/**
 * This file contains the order state
 */

import localOrders from '@/data/orders.json';
import { RootState } from '@/state/store';
import { Order, OrderState, OrderStatus } from '@/state/types/orderSlice.types';

import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: OrderState = {
    items: localOrders as Order[],
};

const orderSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {
        /**
         * This reducer adds the order object to the state object
         * @param state - the state object
         * @param action - the action dispatched by the component
         */
        addOrder: (state, action: PayloadAction<Order>) => {
            state.items.unshift(action.payload);
        },
        /**
         * This reducer finds the order in the state and updates it
         * @param state - the state object
         * @param action - the action dispatched by the component
         */
        updateOrderStatus: (
            state,
            action: PayloadAction<{ id: string; status: OrderStatus }>,
        ) => {
            const order = state.items.find((o) => o.id === action.payload.id);
            if (order) {
                order.status = action.payload.status;
            }
        },
    },
});

export const selectMyOrders = createSelector(
    [
        (state: RootState) => state.orders.items,
        (state: RootState) => state.restaurants.items,
        (state: RootState) => state.auth.user,
    ],
    (orders, restaurants, user): Order[] => {
        if (user?.role === 'Customer') {
            return orders.filter((o) => o.customerId === user.id);
        }
        if (user?.role === 'Owner') {
            const myRestaurants = restaurants
                .filter((r) => r.ownerId === user.id)
                .map((r) => r.id);
            return orders.filter((o) => myRestaurants.includes(o.restaurantId));
        }
        return [];
    },
);

export const { addOrder, updateOrderStatus } = orderSlice.actions;
export default orderSlice.reducer;
