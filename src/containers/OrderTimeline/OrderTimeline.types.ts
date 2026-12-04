import { OrderStatus } from '@/state/types/orderSlice.types';

export interface OrderTimelineContainerProps {
    orderId: string;
    status: OrderStatus;
}
