/**
 * This file contains the cart contents: item rows,price summary and place order button
 */

import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import RemoveIcon from '@mui/icons-material/Remove';
import {
    Alert,
    Breadcrumbs,
    Button,
    IconButton,
    Link as MuiLink,
    Typography,
} from '@mui/material';

import {
    Cart,
    CartDetails,
    CartSummary,
    Heading,
    ItemContainer,
    ItemName,
    Line,
    LineBottom,
    LineDetails,
    LineImage,
    LineTop,
    Muted,
    Qty,
    QtyControl,
    RestaurantName,
    StockWarning,
    Summary,
    SummaryRow,
    TotalRow,
} from '@/components/CartContents/CartContents.styles';
import { EmptyState } from '@/components/EmptyState.component';
import { DISCOVER_ROUTE, ORDERS_ROUTE } from '@/constant';
import {
    CartItems,
    changeQuantity,
    removeItem,
    selectBookingFee,
    selectTotal,
    subTotal,
} from '@/state/slices/cartSlice';
import { clearCart } from '@/state/slices/cartSlice';
import { decreaseStock } from '@/state/slices/menuSlice';
import { addOrder } from '@/state/slices/orderSlice';
import { RootState } from '@/state/store';
import { Order } from '@/state/types/orderSlice.types';
import { formatPrice } from '@/utils/format';

export const CartContents = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.auth.user);
    const [error, setError] = useState('');
    const [isPlacing, setIsPlacing] = useState(false);
    const cartItems = useSelector(CartItems);
    const cartTotal = useSelector(subTotal);
    const bookingFee = useSelector(selectBookingFee);
    const total = useSelector(selectTotal);
    const restaurant = useSelector((state: RootState) =>
        state.restaurants.items.find((r) => r.id === state.cart.restaurantId),
    );
    const handlePlaceOrder = async () => {
        setIsPlacing(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setError('');
        if (!user) {
            return;
        }
        if (!restaurant) {
            setError('This restaurant is no longer available');
            return;
        }
        const unavailable = cartItems.find(
            ({ item, quantity }) => quantity > item.stock,
        );
        if (unavailable) {
            const { name, stock } = unavailable.item;
            if (stock === 0) {
                setError(`${name} is out of stock.`);
            } else {
                setError(`Only ${stock} of ${name} left`);
            }
            return;
        }
        const order: Order = {
            id: `O-${Date.now()}`,
            customerId: user.id,
            customerName: user.name,
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
            items: cartItems.map(({ item, quantity }) => ({
                itemId: item.id,
                name: item.name,
                price: item.price,
                quantity: quantity,
            })),
            total: cartTotal,
            subTotal: total,
            bookingFee: bookingFee,
            createdAt: new Date().toString(),
            status: 'Pending',
        };
        dispatch(addOrder(order));
        dispatch(
            decreaseStock(
                cartItems.map(({ item, quantity }) => ({
                    itemId: item.id,
                    quantity: quantity,
                })),
            ),
        );
        dispatch(clearCart());
        void navigate(ORDERS_ROUTE, {
            replace: true,
            state: { placeOrderId: order.id },
        });
        setIsPlacing(false);
    };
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
        <Cart>
            <CartDetails>
                <Breadcrumbs aria-label="breadcrumb">
                    <MuiLink
                        component={Link}
                        to={DISCOVER_ROUTE}
                        underline="hover"
                        color="primary"
                    >
                        Discover
                    </MuiLink>
                    <Typography color="primary">Your Cart</Typography>
                </Breadcrumbs>
                <Heading variant="h3">
                    Your Order from{' '}
                    <RestaurantName>
                        {restaurant?.name ?? 'the restaurant'}
                    </RestaurantName>
                </Heading>
                <ItemContainer>
                    {cartItems.map(({ item, quantity }) => (
                        <Line key={item.id}>
                            <LineImage src={item.image} alt="restaurant" />
                            <LineDetails>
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
                                        onClick={() =>
                                            dispatch(removeItem(item.id))
                                        }
                                    >
                                        <DeleteOutlineIcon color="warning" />
                                    </IconButton>
                                </LineBottom>

                                {quantity > item.stock && (
                                    <StockWarning variant="body1">
                                        {item.stock === 0
                                            ? 'Out of stock. Remove this item to continue.'
                                            : `Only ${item.stock} left. Reduce the quantity to continue.`}
                                    </StockWarning>
                                )}
                            </LineDetails>
                        </Line>
                    ))}
                </ItemContainer>
            </CartDetails>
            <CartSummary>
                <Summary>
                    <SummaryRow>
                        <Typography>Total</Typography>
                        <Typography>{formatPrice(cartTotal)}</Typography>
                    </SummaryRow>
                    <SummaryRow>
                        <Muted>Booking fee</Muted>
                        <Typography>{formatPrice(bookingFee)}</Typography>
                    </SummaryRow>
                    <TotalRow>
                        <Typography>Total</Typography>
                        <Typography>{formatPrice(total)}</Typography>
                    </TotalRow>
                </Summary>
                {error && <Alert severity="error">{error}</Alert>}
                <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    disabled={stockMismatch}
                    loading={isPlacing}
                    onClick={() => void handlePlaceOrder()}
                >
                    Place Order
                </Button>
            </CartSummary>
        </Cart>
    );
};
