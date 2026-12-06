/**
 * This file contains the redux store configuration
 */
import authReducer from '@/state/slices/authSlice';
import cartReducer from '@/state/slices/cartSlice';
import CouponReducer from '@/state/slices/couponSlice';
import menuReducer from '@/state/slices/menuSlice';
import orderReducer from '@/state/slices/orderSlice';
import restaurantReducer from '@/state/slices/restaurantSlice';

import { configureStore } from '@reduxjs/toolkit';

/**
 * The application's Redux store.
 * Register each feature's reducer in the `reducer` map below,
 */
export const store = configureStore({
    reducer: {
        auth: authReducer,
        restaurants: restaurantReducer,
        menu: menuReducer,
        cart: cartReducer,
        orders: orderReducer,
        coupons: CouponReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
