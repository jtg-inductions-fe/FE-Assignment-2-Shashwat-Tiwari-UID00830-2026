/**
 * This file contains the type definitions of the cart slice
 */

import { MenuItem } from '@/state/types/menuSlice.types';

export interface CartEntry {
    userId: string;
    itemId: string;
    quantity: number;
}

export interface CartState {
    restaurantId: string | null;
    items: CartEntry[];
}

export interface CartItem {
    item: MenuItem;
    quantity: number;
}
