import { Coupon } from '@/state/types/couponSlice.types';

export interface CouponFormProps {
    restaurantId: string;
    open: boolean;
    onClose: () => void;
    coupon?: Coupon;
    onSubmit: (coupon: Coupon) => void;
}
