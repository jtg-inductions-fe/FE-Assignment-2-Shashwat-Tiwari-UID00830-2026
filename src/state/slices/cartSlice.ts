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
        /**
         * This reducer adds the cart object to the state
         * @param state - the state object
         * @param action - the action dispatched by the component
         */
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
        /**
         * this reducer changes the quantity of the item after a checkout
         * @param state - the state object
         * @param action - the action dispatched by the component
         */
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
        /**
         * This reducer removes the item whose it is passed as an action
         * @param state - the state object
         * @param action - the action dispatched by the component
         */
        removeItem: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                (e) => e.itemId !== action.payload,
            );
            if (state.items.length === 0) state.restaurantId = null;
        },
        /**
         * This reducer clears the cart
         * @returns initial state
         */
        clearCart: () => initialState,
    },
});
/**
 * Selects and populates all cart items belonging to the users
 *
 * @param {Object} state - The Redux state
 * @returns {CartItem[]} Array of cart items with all the item information
 */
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

/**
 * Calculates the total number of individual items in the user's cart
 *
 * @param {Object} state - The Redux state
 * @returns {number} Sum of quantities of items in the cart
 */
export const CartCount = createSelector([CartItems], (lines) =>
    lines.reduce((sum, { quantity }) => sum + quantity, 0),
);

/**
 * Calculates the pre-fee subtotal price of all items in the user's cart.
 *
 * @param {Object} state - The Redux state
 * @returns {number} Total cost of all items before booking fees
 */
export const subTotal = createSelector([CartItems], (lines) =>
    lines.reduce((sum, { item, quantity }) => sum + item.price * quantity, 0),
);

/**
 * Calculates the booking fee based on the cart subtotal.
 * returns the max value between 1% or 20
 *
 * @param {Object} state - The Redux root state
 * @returns {number} The calculated booking fee
 */
export const selectBookingFee = createSelector([subTotal], (subtotal) => {
    if (subtotal === 0) return 0;
    return Math.max(20, subtotal * 0.01);
});

/**
 * Calculates the final checkout total including the subtotal and booking fee
 *
 * @param {Object} state - The Redux state
 * @returns {number} Final payable amount
 */
export const selectTotal = createSelector(
    [subTotal, selectBookingFee],
    (subtotal, fee) => subtotal + fee,
);

export const { addItem, changeQuantity, removeItem, clearCart } =
    cartSlice.actions;
export default cartSlice.reducer;
