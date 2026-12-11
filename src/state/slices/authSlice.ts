/**
 * This module contains the authentication slice of the redux toolkit.
 */
import { AuthState, User } from '@/state/types/authSlice.types';
import {
    loadFromStorage,
    removeFromStorage,
    saveToStorage,
} from '@/utils/storage';

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const savedUser = loadFromStorage('user', null);

const initialState: AuthState = {
    user: savedUser,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        /**
         * This reducer stores the user object in the state object.
         */
        registerSuccess: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
            saveToStorage('user', action.payload);
        },
        /**
         * This reducer stores the user object in the state object.
         */

        loginSuccess: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
            saveToStorage('user', action.payload);
        },
        /**
         * This function removes the user object from the state, mimicing the logout functionality
         */
        logout: (state) => {
            state.user = null;
            removeFromStorage('user');
        },
    },
});

export const { registerSuccess, loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;
