/**
 * This file contains the Orders container consisting of the business logic
 */
import { useSelector } from 'react-redux';

import { Orders } from '@/components/Orders/Orders.component';
import { selectMyOrders } from '@/state/slices/orderSlice';
import type { RootState } from '@/state/store';

export const OrdersContainer = () => {
    const orders = useSelector((state: RootState) => selectMyOrders(state));
    const user = useSelector((state: RootState) => state.auth.user);

    return <Orders orders={orders} user={user} />;
};
