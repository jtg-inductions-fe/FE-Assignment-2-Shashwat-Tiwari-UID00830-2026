/**
 * This file contains the rendering logic and UI for the cart contents.
 */
import { useState } from 'react';

import { Link } from 'react-router-dom';

import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import RemoveIcon from '@mui/icons-material/Remove';
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Alert,
    Breadcrumbs,
    Button,
    IconButton,
    Link as MuiLink,
    Typography,
} from '@mui/material';

import {
    BtnContainer,
    Cart,
    CartDetails,
    CartSummary,
    CouponCode,
    CouponContainer,
    CouponDescription,
    CouponDiscount,
    CouponInfo,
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
import { CartContentsProps } from '@/components/CartContents/CartContents.types';
import { EmptyState } from '@/components/EmptyState.component';
import { DISCOVER_ROUTE } from '@/constant';
import { formatPrice } from '@/utils/format';

export const CartContentsComponent = ({
    cartItems,
    cartTotal,
    bookingFee,
    total,
    restaurant,
    restaurantCoupons,
    onChangeQuantity,
    onRemoveItem,
    onPlaceOrder,
    appliedCoupon,
    setAppliedCoupon,
}: CartContentsProps) => {
    const [error, setError] = useState('');
    const [isPlacing, setIsPlacing] = useState(false);
    const discount = appliedCoupon
        ? (cartTotal * appliedCoupon.percentDiscount) / 100
        : 0;
    const discountedTotal = total - discount;

    const handlePlaceOrder = async () => {
        setIsPlacing(true);
        setError('');
        try {
            const message = await onPlaceOrder();
            if (message) setError(message);
        } finally {
            setIsPlacing(false);
        }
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
                                                onChangeQuantity(item.id, -1)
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
                                                onChangeQuantity(item.id, 1)
                                            }
                                        >
                                            <AddIcon fontSize="small" />
                                        </IconButton>
                                    </QtyControl>
                                    <IconButton
                                        aria-label={`Remove ${item.name}`}
                                        onClick={() => onRemoveItem(item.id)}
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
                    {appliedCoupon && (
                        <SummaryRow>
                            <Muted>
                                Coupon discount ({appliedCoupon.percentDiscount}
                                %)
                            </Muted>
                            <Typography>-{formatPrice(discount)}</Typography>
                        </SummaryRow>
                    )}
                    <TotalRow>
                        <Typography>Total</Typography>
                        <Typography>{formatPrice(discountedTotal)}</Typography>
                    </TotalRow>
                </Summary>
                <Accordion>
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="coupons-content"
                    >
                        <Typography>
                            Available Coupons ({restaurantCoupons.length})
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        {restaurantCoupons.length === 0 ? (
                            <Muted>
                                No coupons available for this restaurant.
                            </Muted>
                        ) : (
                            restaurantCoupons.map((coupon) => (
                                <CouponContainer key={coupon.id}>
                                    <CouponInfo>
                                        <CouponCode>
                                            {coupon.couponId}
                                        </CouponCode>
                                        <CouponDescription>
                                            {coupon.couponDescription}
                                        </CouponDescription>
                                        <CouponDiscount>
                                            {coupon.percentDiscount}% off
                                        </CouponDiscount>
                                    </CouponInfo>
                                    <BtnContainer>
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            disabled={
                                                appliedCoupon?.id === coupon.id
                                            }
                                            onClick={() =>
                                                setAppliedCoupon(coupon)
                                            }
                                        >
                                            {appliedCoupon?.id === coupon.id
                                                ? 'Applied'
                                                : 'Apply'}
                                        </Button>
                                    </BtnContainer>
                                </CouponContainer>
                            ))
                        )}
                    </AccordionDetails>
                </Accordion>
                {appliedCoupon && (
                    <Alert
                        severity="success"
                        action={
                            <Button
                                color="inherit"
                                size="small"
                                onClick={() => setAppliedCoupon(null)}
                            >
                                Remove
                            </Button>
                        }
                    >
                        Coupon {appliedCoupon.couponId} applied!
                    </Alert>
                )}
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
