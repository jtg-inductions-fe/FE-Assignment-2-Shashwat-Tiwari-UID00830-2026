/**
 * This file contains the container for the Discover page.
 * It handles data and store communication only.
 */
import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { Discover } from '@/components';
import { deleteMenuItemsByRestaurant } from '@/state/slices/menuSlice';
import { deleteRestaurant } from '@/state/slices/restaurantSlice';
import { RootState } from '@/state/store';

export const DiscoverContainer = () => {
    const user = useSelector((state: RootState) => state.auth.user);
    const [Error, setError] = useState('');
    const restaurants = useSelector(
        (state: RootState) => state.restaurants.items,
    );
    const dispatch = useDispatch();
    const orders = useSelector((state: RootState) => state.orders.items);
    const handleDeleteRestaurant = (id: string) => {
        const hasActiveOrders = orders.some(
            (order) =>
                order.restaurantId === id &&
                [
                    'Pending',
                    'Accepted',
                    'Preparing',
                    'Out for delivery',
                ].includes(order.status),
        );
        if (hasActiveOrders) {
            setError(
                'Cannot delete restaurants because it has active orders. Please process them first',
            );
            return;
        }
        dispatch(deleteRestaurant(id));
        dispatch(deleteMenuItemsByRestaurant(id));
    };

    return (
        <Discover
            setError={setError}
            error={Error}
            user={user}
            restaurants={restaurants}
            onDeleteRestaurant={handleDeleteRestaurant}
        />
    );
};
