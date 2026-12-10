import localMenu from '@/data/menu.json';
import { MenuItem, MenuState } from '@/state/types/menuSlice.types';

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: MenuState = {
    items: localMenu as MenuItem[],
};

const menuSlice = createSlice({
    name: 'menu',
    initialState,
    reducers: {
        /**
         * This reducer adds the menu object to the state object
         * @param state - The state object
         * @param action - the action object passed by a component
         */
        addMenuItem: (state, action: PayloadAction<MenuItem>) => {
            state.items.push(action.payload);
        },
        /**
         * This reducer finds the menu object in the state and updates it if found
         * @param state - The state object
         * @param action - the action object passed by a component
         */
        updateMenuItem: (state, action: PayloadAction<MenuItem>) => {
            const index = state.items.findIndex(
                (m) => m.id === action.payload.id,
            );
            if (index !== -1) state.items[index] = action.payload;
        },
        /**
         * This reducer deletes the menu object whose id is passed in the payload
         * @param state - The state object
         * @param action - the action object passed by a component
         */
        deleteMenuItem: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((m) => m.id !== action.payload);
        },
        /**
         * This reducer deletes the menu items of the restaurant which gets deleted by the owner
         * @param state - The state object
         * @param action - the action object passed by a component
         */
        deleteMenuItemsByRestaurant: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                (i) => i.restaurantId !== action.payload,
            );
        },
        /**
         * This reducer finds the present menu item in the state and decreases its quantity
         * @param state - The state object
         * @param action - the action object passed by a component
         */
        decreaseStock: (
            state,
            action: PayloadAction<{ itemId: string; quantity: number }[]>,
        ) => {
            action.payload.forEach(({ itemId, quantity }) => {
                const item = state.items.find((i) => i.id === itemId);
                if (item) item.stock = Math.max(0, item.stock - quantity);
            });
        },
        /**
         * This reducer finds the present menu item in the state and increases its quantity
         * @param state - The state object
         * @param action - the action object passed by a component
         */
        increaseStock: (
            state,
            action: PayloadAction<{ itemId: string; quantity: number }[]>,
        ) => {
            action.payload.forEach(({ itemId, quantity }) => {
                const item = state.items.find((i) => i.id === itemId);
                if (item) item.stock += quantity;
            });
        },
    },
});

export const {
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    deleteMenuItemsByRestaurant,
    decreaseStock,
    increaseStock,
} = menuSlice.actions;
export default menuSlice.reducer;
