/**
 * This file contains the cart page, opened from the header cart icon.
 */

import { CartContents } from '@/components/CartContents/CartContents.component';

export const Cart = () => <CartContents onPlaceOrder={() => undefined} />;
