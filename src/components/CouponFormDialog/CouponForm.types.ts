import { Coupon } from '@/state/types/couponSlice.types';
import { Restaurant } from '@/state/types/restaurantSlice.types';

export interface CouponFormProps {
    open: boolean;
    restaurants: Restaurant[];
    onClose: () => void;
    coupon?: Coupon;
    onSubmit: (coupon: Coupon) => void;
}
