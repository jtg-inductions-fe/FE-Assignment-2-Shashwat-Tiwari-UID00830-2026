/**
 * This file contains all the type definitions for the order slice of redux state
 */

export type OrderStatus =
    | 'Pending'
    | 'Accepted'
    | 'Preparing'
    | 'Out for delivery'
    | 'Delivered'
    | 'Rejected';

export interface OrderItem {
    itemId: string;
    name: string;
    price: number;
    quantity: number;
}

export interface Order {
    id: string;
    customerId: string;
    customerName: string;
    restaurantId: string;
    restaurantName: string;
    items: OrderItem[];
    bookingFee: number;
    discountAmount: number;
    itemTotal: number;
    finalTotal: number;
    createdAt: string;
    status: OrderStatus;
}

export interface OrderState {
    items: Order[];
}
