/**
 * This file contains the type definitions of ordertimeline component
 */

import { OrderStatus } from '@/state/types/orderSlice.types';

export interface OrderTimelineProps {
    status: OrderStatus;
    isOwner: boolean;
    onStatusChange: (status: OrderStatus) => void;
}
