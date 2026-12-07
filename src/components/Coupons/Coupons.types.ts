import { Coupon } from '@/state/types/couponSlice.types';
import { Restaurant } from '@/state/types/restaurantSlice.types';

export interface CouponProps {
    coupons: Coupon[];
    restaurants: Restaurant[];
    addCoupon: (coupon: Coupon) => void;
    updateCoupon: (coupon: Coupon) => void;
    deleteCoupon: (coupon: Coupon) => void;
}
