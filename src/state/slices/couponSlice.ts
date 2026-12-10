/**
 * This file contains the coupons slice of the state
 */

import localCoupons from '@/data/coupons.json';
import { Coupon, CouponsArray } from '@/state/types/couponSlice.types';

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: CouponsArray = {
    Coupons: localCoupons,
};

const couponSlice = createSlice({
    name: 'coupons',
    initialState,
    reducers: {
        /**
         * This reducer adds the coupon object to the state object
         * @param state - the state object
         * @param action - the action dispatched by the component
         */
        addCoupons: (state, action: PayloadAction<Coupon>) => {
            state.Coupons.push(action.payload);
        },
        /**
         * This reducer finds an existing coupons in the state object and updates it
         * @param state - the state object
         * @param action - the action dispatched by the component
         */
        updateCoupons: (state, action: PayloadAction<Coupon>) => {
            const index = state.Coupons.findIndex(
                (Coupons) => Coupons.id === action.payload.id,
            );
            if (index !== -1) {
                state.Coupons[index] = action.payload;
            }
        },
        /**
         * This reducer finds the existing coupon object and deletes it
         * @param state - the state object
         * @param action - the action dispatched by the component
         */
        deleteCoupons: (state, action: PayloadAction<Coupon>) => {
            state.Coupons = state.Coupons.filter(
                (Coupons) => Coupons.id !== action.payload.id,
            );
        },
    },
});

export const { addCoupons, updateCoupons, deleteCoupons } = couponSlice.actions;
export default couponSlice.reducer;
