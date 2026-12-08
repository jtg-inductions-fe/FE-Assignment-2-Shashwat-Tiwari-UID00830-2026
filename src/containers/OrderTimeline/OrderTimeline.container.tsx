import { useDispatch, useSelector } from 'react-redux';

import { OrderTimeline } from '@/components/OrderTimeline/OrderTimeline.component';
import { OrderTimelineContainerProps } from '@/containers/OrderTimeline/OrderTimeline.types';
import { increaseStock } from '@/state/slices/menuSlice';
import { updateOrderStatus } from '@/state/slices/orderSlice';
import type { RootState } from '@/state/store';
import type { OrderStatus } from '@/state/types/orderSlice.types';

export const OrderTimelineContainer = ({
    orderId,
    status,
}: OrderTimelineContainerProps) => {
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.auth.user);
    const isOwner = user?.role === 'Owner';
    const orderItems = useSelector(
        (state: RootState) =>
            state.orders.items.find((order) => order.id === orderId)?.items ??
            [],
    );
    const handleStatusChange = (newStatus: OrderStatus) => {
        if (newStatus === 'Rejected') {
            dispatch(
                increaseStock(
                    orderItems.map((item) => ({
                        itemId: item.itemId,
                        quantity: item.quantity,
                    })),
                ),
            );
        }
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
