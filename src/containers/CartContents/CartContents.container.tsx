/**
 * This file contains the container for the cart contents.
 * It handles state communication, order creation and navigation.
 */
import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { CartContentsComponent } from '@/components/CartContents/CartContents.component';
import { ORDERS_ROUTE } from '@/constant';
import {
    CartItems,
    changeQuantity,
    clearCart,
    removeItem,
    selectBookingFee,
    selectTotal,
    subTotal,
} from '@/state/slices/cartSlice';
import { decreaseStock } from '@/state/slices/menuSlice';
import { addOrder } from '@/state/slices/orderSlice';
import { RootState } from '@/state/store';
import { Coupon } from '@/state/types/couponSlice.types';
import { Order } from '@/state/types/orderSlice.types';

export const CartContents = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.auth.user);
    const cartItems = useSelector(CartItems);
    const cartTotal = useSelector(subTotal);
    const bookingFee = useSelector(selectBookingFee);
    const total = useSelector(selectTotal);
    const restaurant = useSelector((state: RootState) =>
        state.restaurants.items.find((r) => r.id === state.cart.restaurantId),
    );
    const coupons = useSelector((state: RootState) => state.coupons.Coupons);
    const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
    const discount = appliedCoupon
        ? (cartTotal * appliedCoupon.percentDiscount) / 100
        : 0;
    const restaurantCoupons = coupons.filter(
        (coupon) => coupon.restaurantId === restaurant?.id,
    );
    const handleChangeQuantity = (itemId: string, change: -1 | 1) => {
        dispatch(changeQuantity({ itemId, change }));
    };
    const handleRemoveItem = (itemId: string) => {
        dispatch(removeItem(itemId));
    };
    const handlePlaceOrder = async () => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        if (!user) return null;
        if (!restaurant) return 'This restaurant is no longer available';
        const unavailable = cartItems.find(
            ({ item, quantity }) => quantity > item.stock,
        );
        if (unavailable) {
            const { name, stock } = unavailable.item;
            if (stock === 0) return `${name} is out of stock.`;
            return `Only ${stock} of ${name} left`;
        }
        const order: Order = {
            id: `O-${Date.now()}`,
            customerId: user.id,
            customerName: user.name,
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
            items: cartItems.map(({ item, quantity }) => ({
                itemId: item.id,
                name: item.name,
                price: item.price,
                quantity,
            })),
            total: cartTotal,
            discountAmount: discount,
            subTotal: total,
            bookingFee,
            createdAt: new Date().toString(),
            status: 'Pending',
        };
        dispatch(addOrder(order));
        dispatch(
            decreaseStock(
                cartItems.map(({ item, quantity }) => ({
                    itemId: item.id,
                    quantity,
                })),
            ),
        );
        dispatch(clearCart());
        void navigate(ORDERS_ROUTE, {
            replace: true,
        });
        return null;
    };
    return (
        <CartContentsComponent
            cartItems={cartItems}
            cartTotal={cartTotal}
            bookingFee={bookingFee}
            total={total}
            restaurant={restaurant}
            restaurantCoupons={restaurantCoupons}
            onChangeQuantity={handleChangeQuantity}
            onRemoveItem={handleRemoveItem}
            onPlaceOrder={handlePlaceOrder}
            appliedCoupon={appliedCoupon}
            setAppliedCoupon={setAppliedCoupon}
        />
    );
};
