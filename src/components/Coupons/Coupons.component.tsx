import { useState } from 'react';

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Box, Button, IconButton, Typography } from '@mui/material';

import { ConfirmDialog } from '@/components/ConfirmDialog/ConfirmDialog.component';
import { CouponFormDialog } from '@/components/CouponFormDialog/CouponForm.component';
import { CouponProps } from '@/components/Coupons/Coupons.types';
import { Coupon } from '@/state/types/couponSlice.types';

import {
    CouponActions,
    CouponCard,
    CouponContainer,
    CouponContent,
    CouponHeader,
    CouponRestaurant,
    CouponsPageHeader,
    DiscountChip,
    Page,
} from './Coupons.styles';
import {
    CouponCode,
    CouponDescription,
} from '../CartContents/CartContents.styles';
import { EmptyState } from '../EmptyState/EmptyState.component';

export const CouponsComponent = ({
    coupons,
    restaurants,
    addCoupon,
    updateCoupon,
    deleteCoupon,
}: CouponProps) => {
    const [open, setOpen] = useState(false);
    const [selectedCoupon, setSelectedCoupon] = useState<Coupon | undefined>();
    const [couponToDelete, setCouponToDelete] = useState<Coupon | null>(null);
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
                <Typography variant="h3" component="h1" color="primary">
                    Manage Coupons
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
                    {coupons.map((coupon) => {
                        const restaurant = restaurants.find(
                            (item) => item.id === coupon.restaurantId,
                        );
                        return (
                            <CouponCard key={coupon.id} variant="outlined">
                                <CouponContent>
                                    <CouponHeader>
                                        <CouponCode>
                                            {coupon.couponId}
                                        </CouponCode>
                                        <DiscountChip
                                            label={`${coupon.percentDiscount}% OFF`}
                                            color="success"
                                            size="small"
                                        />
                                    </CouponHeader>

                                    <CouponDescription>
                                        {coupon.couponDescription}
                                    </CouponDescription>

                                    <CouponRestaurant>
                                        Restaurant: {restaurant?.name}
                                    </CouponRestaurant>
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
                                        onClick={() =>
                                            setCouponToDelete(coupon)
                                        }
                                    >
                                        <DeleteIcon
                                            fontSize="small"
                                            color="error"
                                        />
                                    </IconButton>
                                </CouponActions>
                            </CouponCard>
                        );
                    })}
                </CouponContainer>
            )}
            <CouponFormDialog
                open={open}
                restaurants={restaurants}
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
