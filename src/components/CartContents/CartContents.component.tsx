/**
 * This file contains the cart contents: item rows,price summary and place order button
 */

import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import RemoveIcon from '@mui/icons-material/Remove';
import {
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
} from '@/components/CartContents/CartContents.styles';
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

export const CartContents = () => {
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
                </Summary>
                <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    disabled={stockMismatch}
                >
                    Place Order
                </Button>
            </CartSummary>
        </Cart>
    );
};
