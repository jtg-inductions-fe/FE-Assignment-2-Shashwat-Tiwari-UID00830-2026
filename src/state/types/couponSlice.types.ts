/**
 * This file contains the type definitions of coupon Slice
 */

export interface Coupon {
    id: string;
    couponId: string;
    couponDescription: string;
    restaurantId: string;
    percentDiscount: number;
}

export interface CouponsArray {
    Coupons: Coupon[];
}
