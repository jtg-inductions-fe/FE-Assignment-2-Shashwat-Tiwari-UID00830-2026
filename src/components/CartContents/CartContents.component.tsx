/**
 * This file contains the cart contents: item rows,price summary and place order button
 */

import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import RemoveIcon from '@mui/icons-material/Remove';
import { Button, IconButton, Typography } from '@mui/material';

import {
    BackLink,
    Heading,
    ItemName,
    Line,
    LineBottom,
    LineTop,
    Muted,
    Qty,
    QtyControl,
    Root,
    StockWarning,
    Summary,
    SummaryRow,
} from '@/components/CartContents/CartContents.styles';
import { CartContentsProps } from '@/components/CartContents/CartContents.types';
import { EmptyState } from '@/components/EmptyState.component';
import { DISCOVER_ROUTE } from '@/constant';
import {
    CartItems,
    changeQuantity,
    removeItem,
    subTotal,
} from '@/state/slices/cartSlice';
import { RootState } from '@/state/store';
import { formatPrice } from '@/utils/format';

export const CartContents = ({
    onPlaceOrder,
    isPlacing = false,
}: CartContentsProps) => {
    const dispatch = useDispatch();
    const cartItems = useSelector(CartItems);
    const cartTotal = useSelector(subTotal);
    const restaurant = useSelector((state: RootState) =>
        state.restaurants.items.find((r) => r.id === state.cart.restaurantId),
    );
    if (cartItems.length === 0) {
        return (
            <EmptyState>
                <Typography>Your cart is empty</Typography>
                <Button
                    component={Link}
                    to={DISCOVER_ROUTE}
                    variant="contained"
                >
                    Browse restaurants
                </Button>
            </EmptyState>
        );
    }
    const stockMismatch = cartItems.some(
        ({ item, quantity }) => quantity > item.stock,
    );
    return (
        <Root>
            <BackLink to={DISCOVER_ROUTE}> ⬅ Back to Ordering</BackLink>
            <Heading variant="body1">
                Your Order from {restaurant?.name ?? 'the restaurant'}
            </Heading>
            <div>
                {cartItems.map(({ item, quantity }) => (
                    <Line key={item.id}>
                        <LineTop>
                            <div>
                                <ItemName>{item.name}</ItemName>
                                <Muted variant="body1">
                                    {formatPrice(item.price)} each
                                </Muted>
                            </div>
                            <ItemName>
                                {formatPrice(item.price * quantity)}
                            </ItemName>
                        </LineTop>
                        <LineBottom>
                            <QtyControl>
                                <IconButton
                                    size="small"
                                    aria-label={`Decrease Quantity of ${item.name}`}
                                    onClick={() =>
                                        dispatch(
                                            changeQuantity({
                                                itemId: item.id,
                                                change: -1,
                                            }),
                                        )
                                    }
                                >
                                    <RemoveIcon fontSize="small" />
                                </IconButton>
                                <Qty>{quantity}</Qty>
                                <IconButton
                                    size="small"
                                    aria-label={`Increase quantity of ${item.name}`}
                                    disabled={quantity >= item.stock}
                                    onClick={() =>
                                        dispatch(
                                            changeQuantity({
                                                itemId: item.id,
                                                change: 1,
                                            }),
                                        )
                                    }
                                >
                                    <AddIcon fontSize="small" />
                                </IconButton>
                            </QtyControl>
                            <IconButton
                                aria-label={`Remove ${item.name}`}
                                onClick={() => dispatch(removeItem(item.id))}
                            >
                                <DeleteOutlineIcon />
                            </IconButton>
                        </LineBottom>
                        {quantity > item.stock && (
                            <StockWarning variant="body1">
                                {item.stock === 0
                                    ? 'Out of stock. Remove this item to continue.'
                                    : `Only ${item.stock} left. Reduce the quantity to continue.`}
                            </StockWarning>
                        )}
                    </Line>
                ))}
            </div>
            <Summary>
                <SummaryRow>
                    <Typography>Total</Typography>
                    <Typography>{formatPrice(cartTotal)}</Typography>
                </SummaryRow>
            </Summary>
            <Button
                variant="contained"
                color="secondary"
                size="large"
                loading={isPlacing}
                disabled={stockMismatch}
                onClick={onPlaceOrder}
            >
                Place Order
            </Button>
        </Root>
    );
};
