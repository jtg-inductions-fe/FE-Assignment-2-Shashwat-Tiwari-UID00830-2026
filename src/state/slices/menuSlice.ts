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
        addMenuItem: (state, action: PayloadAction<MenuItem>) => {
            state.items.push(action.payload);
        },
        updateMenuItem: (state, action: PayloadAction<MenuItem>) => {
            const index = state.items.findIndex(
                (m) => m.id === action.payload.id,
            );
            if (index !== -1) state.items[index] = action.payload;
        },
        deleteMenuItem: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((m) => m.id !== action.payload);
        },
        deleteMenuItemsByRestaurant: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                (i) => i.restaurantId !== action.payload,
            );
        },
        decreaseStock: (
            state,
            action: PayloadAction<{ itemId: string; quantity: number }[]>,
        ) => {
            action.payload.forEach(({ itemId, quantity }) => {
                const item = state.items.find((i) => i.id === itemId);
                if (item) item.stock = Math.max(0, item.stock - quantity);
            });
        },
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
