/**
 * This file contains the restaurants State.
 */

import localRestaurants from '@/data/restaurants.json';
import {
    Restaurant,
    RestaurantState,
} from '@/state/types/restaurantSlice.types';

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: RestaurantState = {
    items: localRestaurants as Restaurant[],
};

const restaurantSlice = createSlice({
    name: 'restaurants',
    initialState,
    reducers: {
        /**
         * This reducer adds the restaurants object in the state object
         * @param state - the state object
         * @param action - the dispatched action by components
         */
        addRestaurant: (state, action: PayloadAction<Restaurant>) => {
            state.items.push(action.payload);
        },
        /**
         * This reducer finds an existing restaurant object in the state object and updates it if found
         * @param state - the state object
         * @param action - the dispatched action by components
         */
        updateRestaurant: (state, action: PayloadAction<Restaurant>) => {
            const index = state.items.findIndex(
                (r) => r.id === action.payload.id,
            );
            if (index !== -1) state.items[index] = action.payload;
        },
        /**
         * This reducer deletes the restaurant which matches the payload id
         * @param state - the state object
         * @param action - the dispatched action by components
         */
        deleteRestaurant: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((r) => r.id !== action.payload);
        },
    },
});

export const { addRestaurant, updateRestaurant, deleteRestaurant } =
    restaurantSlice.actions;
export default restaurantSlice.reducer;
