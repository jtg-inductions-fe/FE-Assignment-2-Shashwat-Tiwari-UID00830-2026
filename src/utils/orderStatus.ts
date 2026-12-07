/**
 * This file contains the order status flow and its display functions
 */

import { OrderStatus } from '@/state/types/orderSlice.types';

export const ORDER_FLOW: OrderStatus[] = [
    'Pending',
    'Accepted',
    'Preparing',
    'Out for delivery',
    'Delivered',
];
