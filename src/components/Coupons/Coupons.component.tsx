import { useState } from 'react';

import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Box, Button, IconButton, Typography } from '@mui/material';

import { ConfirmDialog } from '@/components';
import { CouponFormDialog } from '@/components';
import { CouponProps } from '@/components';
import { EmptyState } from '@/components';
import { RootState } from '@/state/store';
import { Coupon } from '@/state/types/couponSlice.types';

import {
    CouponActions,
    CouponCard,
    CouponContainer,
    CouponContent,
    CouponHeader,
    CouponsPageHeader,
    DiscountChip,
    Page,
} from './Coupons.styles';
import {
    CouponCode,
    CouponDescription,
} from '../CartContents/CartContents.styles';

export const CouponsComponent = ({
    coupons,
    restaurants,
    addCoupon,
    updateCoupon,
    deleteCoupon,
}: CouponProps) => {
    const { id } = useParams<{ id: string }>();
    const [open, setOpen] = useState(false);
    const [selectedCoupon, setSelectedCoupon] = useState<Coupon | undefined>();
    const [couponToDelete, setCouponToDelete] = useState<Coupon | null>(null);
    const restaurant = useSelector((state: RootState) =>
        state.restaurants.items.find((r) => r.id === id),
    );
    const handleAddClick = () => {
        if (restaurants.length === 0) return;
        setSelectedCoupon(undefined);
        setOpen(true);
    };
    const handleEditClick = (coupon: Coupon) => {
        setSelectedCoupon(coupon);
        setOpen(true);
    };

    return (
        <Page>
            <CouponsPageHeader>
                <Typography variant="h3" component="h1" color="secondary.dark">
                    Manage Coupons for&nbsp;
                    <Typography component="span" variant="h3" color="primary">
                        {restaurant?.name}
                    </Typography>
                </Typography>
                <Box>
                    <Button
                        variant="contained"
                        onClick={handleAddClick}
                        disabled={restaurants.length === 0}
                    >
                        Add Coupon
                    </Button>
                </Box>
            </CouponsPageHeader>
            {restaurants.length === 0 && (
                <EmptyState>
                    You need to add a restaurant before creating coupons.
                </EmptyState>
            )}
            {restaurants.length !== 0 && coupons.length === 0 ? (
                <EmptyState>
                    No Coupons available. Add your first coupon!
                </EmptyState>
            ) : (
                <CouponContainer>
                    {coupons.map((coupon) => (
                        <CouponCard key={coupon.id} variant="outlined">
                            <CouponContent>
                                <CouponHeader>
                                    <CouponCode>{coupon.couponId}</CouponCode>
                                    <DiscountChip
                                        label={`${coupon.percentDiscount}% OFF`}
                                        color="success"
                                        size="small"
                                    />
                                </CouponHeader>

                                <CouponDescription>
                                    {coupon.couponDescription}
                                </CouponDescription>
                            </CouponContent>

                            <CouponActions>
                                <IconButton
                                    size="small"
                                    aria-label="Edit coupon"
                                    onClick={() => handleEditClick(coupon)}
                                >
                                    <EditIcon
                                        fontSize="small"
                                        color="warning"
                                    />
                                </IconButton>
                                <IconButton
                                    size="small"
                                    aria-label="Delete coupon"
                                    onClick={() => setCouponToDelete(coupon)}
                                >
                                    <DeleteIcon
                                        fontSize="small"
                                        color="error"
                                    />
                                </IconButton>
                            </CouponActions>
                        </CouponCard>
                    ))}
                </CouponContainer>
            )}
            <CouponFormDialog
                restaurantId={id!}
                open={open}
                coupon={selectedCoupon}
                onClose={() => setOpen(false)}
                onSubmit={selectedCoupon ? updateCoupon : addCoupon}
            />
            <ConfirmDialog
                open={Boolean(couponToDelete)}
                title="Delete Coupon?"
                message={`Are you sure you want to delete the coupon "${couponToDelete?.couponId}"? This action cannot be undone.`}
                confirmLabel="Delete"
                onCancel={() => setCouponToDelete(null)}
                onConfirm={() => {
                    if (couponToDelete) {
                        deleteCoupon(couponToDelete);
                        setCouponToDelete(null);
                    }
                }}
            />
        </Page>
    );
};
