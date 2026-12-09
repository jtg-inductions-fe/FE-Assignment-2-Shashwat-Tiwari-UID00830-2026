/**
 * This file contains the cart slice of the global state
 */

import { CartItem, CartState } from '@/state/types/cartSlice.types';

import { RootState } from '../store';

import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: CartState = {
    restaurantId: null,
    items: [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addItem: (
            state,
            action: PayloadAction<{
                userId: string;
                restaurantId: string;
                itemId: string;
                stock: number;
            }>,
        ) => {
            const { restaurantId, itemId, stock, userId } = action.payload;
            if (state.restaurantId !== restaurantId) {
                state.restaurantId = restaurantId;
                state.items = [];
            }

            const existing = state.items.find(
                (item) => item.itemId === itemId && item.userId === userId,
            );
            if (existing) {
                if (existing.quantity < stock) existing.quantity += 1;
            } else {
                state.items.push({ userId, itemId, quantity: 1 });
            }
        },
        changeQuantity: (
            state,
            action: PayloadAction<{
                itemId: string;
                change: -1 | 1;
            }>,
        ) => {
            const entry = state.items.find(
                (e) => e.itemId === action.payload.itemId,
            );
            if (!entry) return;
            entry.quantity += action.payload.change;
            if (entry.quantity <= 0) {
                state.items = state.items.filter(
                    (e) => e.itemId !== entry.itemId,
                );
            }
            if (state.items.length === 0) state.restaurantId = null;
        },
        removeItem: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                (e) => e.itemId !== action.payload,
            );
            if (state.items.length === 0) state.restaurantId = null;
        },
        clearCart: () => initialState,
    },
});

export const CartItems = createSelector(
    [
        (state: RootState) => state.cart.items,
        (state: RootState) => state.menu.items,
        (state: RootState) => state.auth.user,
    ],
    (entries, menuItems, user): CartItem[] => {
        if (!user) return [];

        return entries
            .filter((entry) => entry.userId === user.id)
            .map(({ itemId, quantity }) => ({
                item: menuItems.find((item) => item.id === itemId),
                quantity,
            }))
            .filter((line) => line.item !== undefined) as CartItem[];
    },
);

export const CartCount = createSelector([CartItems], (lines) =>
    lines.reduce((sum, { quantity }) => sum + quantity, 0),
);

export const subTotal = createSelector([CartItems], (lines) =>
    lines.reduce((sum, { item, quantity }) => sum + item.price * quantity, 0),
);

export const selectBookingFee = createSelector([subTotal], (subtotal) => {
    if (subtotal === 0) return 0;
    return Math.max(20, subtotal * 0.01);
});

export const selectTotal = createSelector(
    [subTotal, selectBookingFee],
    (subtotal, fee) => subtotal + fee,
);

export const { addItem, changeQuantity, removeItem, clearCart } =
    cartSlice.actions;
export default cartSlice.reducer;
