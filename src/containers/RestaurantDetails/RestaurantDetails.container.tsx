/**
 * This file contains the container for the restaurant details page.
 * It handles route params, store communication and data shaping.
 */

import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useParams } from 'react-router-dom';

import { RestaurantDetails } from '@/components/RestaurantDetails/RestaurantDetails.component';
import { addItem, CartItems } from '@/state/slices/cartSlice';
import { RootState } from '@/state/store';
import { MenuItem } from '@/state/types/menuSlice.types';

export const RestaurantDetailsContainer = () => {
    const { id } = useParams<{ id: string }>();
    const [pendingItem, setPendingItem] = useState<MenuItem | null>(null);
    const [message, setMessage] = useState('');
    const [warning, setWarning] = useState('');
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.auth.user);
    const restaurant = useSelector((state: RootState) =>
        state.restaurants.items.find((r) => r.id === id),
    );
    const menuItems = useSelector((state: RootState) => state.menu.items);
    const isCustomer = user?.role === 'Customer';
    const getCategories = () => {
        const grouped: Record<string, MenuItem[]> = {};
        menuItems
            .filter((item) => item.restaurantId === id)
            .forEach((item) => {
                if (!grouped[item.category]) {
                    grouped[item.category] = [];
                }
                grouped[item.category].push(item);
            });
        return Object.entries(grouped);
    };
    const cartRestaurantId = useSelector(
        (state: RootState) => state.cart.restaurantId,
    );
    const cartItems = useSelector(CartItems);
    const categories = getCategories();
    const addToCart = (item: MenuItem) => {
        if (!restaurant || !user?.id) return;
        const inCart =
            cartItems.find((line) => line.item.id === item.id)?.quantity ?? 0;
        if (inCart >= item.stock) {
            setMessage('');
            setWarning(`Only ${item.stock} available`);
            return;
        }
        setWarning('');
        dispatch(
            addItem({
                restaurantId: restaurant?.id,
                itemId: item.id,
                stock: item.stock,
                userId: user.id,
            }),
        );
        setMessage(`${item.name} added to cart`);
    };
    const handleAddToCart = (item: MenuItem) => {
        if (!restaurant) return;
        const otherRestaurantInCart =
            cartItems.length > 0 &&
            cartRestaurantId !== null &&
            cartRestaurantId !== restaurant.id;
        if (otherRestaurantInCart) {
            setPendingItem(item);
            return;
        }
        addToCart(item);
    };
    const confirmSwitch = () => {
        if (pendingItem) addToCart(pendingItem);
        setPendingItem(null);
    };
    const isOwner = user?.role === 'Owner' && restaurant?.ownerId === user.id;
    if (user?.role === 'Owner' && !isOwner) {
        return <Navigate to="/discover" replace />;
    }
    return (
        <RestaurantDetails
            restaurant={restaurant}
            categories={categories}
            isCustomer={isCustomer}
            message={message}
            setMessage={setMessage}
            isOwner={isOwner}
            onAddToCart={handleAddToCart}
            warning={warning}
            setWarning={setWarning}
            confirmSwitch={confirmSwitch}
            pendingItem={pendingItem}
            setPendingItem={setPendingItem}
        />
    );
};
