/**
 * This file contains the type definitions of order component
 */

import { User } from '@/state/types/authSlice.types';
import { Order } from '@/state/types/orderSlice.types';

export interface OrderComponentProps {
    orders: Order[];
    user: User | null;
}
