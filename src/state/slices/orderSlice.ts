/**
 * This file contains the order state
 */

import { Order, OrderState } from '@/state/types/orderSlice.types';

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: OrderState = {
    items: [],
};

const orderSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {
        addOrder: (state, action: PayloadAction<Order>) => {
            state.items.unshift(action.payload);
        },
    },
});

export const { addOrder } = orderSlice.actions;
export default orderSlice.reducer;
