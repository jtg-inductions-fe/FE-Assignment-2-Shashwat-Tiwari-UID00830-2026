/**
 * This file contains the type definitions related to cart Contents component
 */

import { CartItems } from '@/state/slices/cartSlice';
import { Coupon } from '@/state/types/couponSlice.types';
import { Restaurant } from '@/state/types/restaurantSlice.types';

export type CartLine = ReturnType<typeof CartItems>[number];

export interface CartContentsProps {
    cartItems: CartLine[];
    cartTotal: number;
    bookingFee: number;
    total: number;
    restaurant: Restaurant | undefined;
    restaurantCoupons: Coupon[];
    onChangeQuantity: (itemId: string, change: -1 | 1) => void;
    onRemoveItem: (itemId: string) => void;
    onPlaceOrder: () => Promise<string | null>;
    appliedCoupon: Coupon | null;
    setAppliedCoupon: (coupon: Coupon | null) => void;
}
