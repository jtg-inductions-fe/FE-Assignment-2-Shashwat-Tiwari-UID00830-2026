import { useDispatch, useSelector } from 'react-redux';

import { OrderTimeline } from '@/components/OrderTimeline/OrderTimeline.component';
import { OrderTimelineContainerProps } from '@/containers/OrderTimeline/OrderTimeline.types';
import { updateOrderStatus } from '@/state/slices/orderSlice';
import type { AppDispatch, RootState } from '@/state/store';
import type { OrderStatus } from '@/state/types/orderSlice.types';

export const OrderTimelineContainer = ({
    orderId,
    status,
}: OrderTimelineContainerProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const user = useSelector((state: RootState) => state.auth.user);
    const isOwner = user?.role === 'Owner';
    const handleStatusChange = (newStatus: OrderStatus) => {
        dispatch(
            updateOrderStatus({
                id: orderId,
                status: newStatus,
            }),
        );
    };
    return (
        <OrderTimeline
            status={status}
            isOwner={isOwner}
            onStatusChange={handleStatusChange}
        />
    );
};
