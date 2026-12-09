/**
 * This file contains the type definitions for the quantity selector component
 */

export interface QuantitySelectorProps {
    isPlacing?: boolean;
    quantity: number;
    itemName: string;
    stock: number;
    onChangeQuantity: (change: -1 | 1) => void;
}
