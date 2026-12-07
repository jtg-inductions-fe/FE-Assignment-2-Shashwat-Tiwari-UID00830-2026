/**
 * This file contains the validations for the coupon add form
 */
import { z } from 'zod';

export const couponSchema = z.object({
    restaurantId: z.string().min(1, 'Please select a restaurant'),
    couponId: z.string().trim().min(5, 'A 5 Character Coupon ID is required'),
    couponDescription: z.string().trim().min(1, 'Description is required'),
    percentDiscount: z
        .number('Please input a Number')
        .min(1, 'Discount must be at least 1%')
        .max(100, 'Discount cannot exceed 100%'),
});

export type CouponFormValues = z.infer<typeof couponSchema>;
