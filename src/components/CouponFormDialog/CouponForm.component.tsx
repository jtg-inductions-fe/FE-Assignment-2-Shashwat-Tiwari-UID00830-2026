import { useEffect } from 'react';

import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';

import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
} from '@mui/material';

import { CouponFormProps } from '@/components';
import { DialogForm } from '@/components/RestaurantFormDialog/RestaurantFormDialog.styles';
import { RootState } from '@/state/store';
import { CouponFormValues, couponSchema } from '@/validations';

import { zodResolver } from '@hookform/resolvers/zod';

export const CouponFormDialog = ({
    restaurantId,
    open,
    onClose,
    onSubmit,
    coupon,
}: CouponFormProps) => {
    const restaurant = useSelector((state: RootState) =>
        state.restaurants.items.find((r) => r.id === restaurantId),
    );
    const EMPTY_VALUES: CouponFormValues = {
        couponId: '',
        couponDescription: '',
        percentDiscount: 1,
    };
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<CouponFormValues>({
        resolver: zodResolver(couponSchema),
        defaultValues: EMPTY_VALUES,
    });
    const handleFormSubmit = (data: CouponFormValues) => {
        const couponData = {
            restaurantId,
            ...data,
            id: coupon?.id ?? `c${Date.now()}`,
        };
        onSubmit(couponData);
        onClose();
    };
    useEffect(() => {
        if (open) {
            reset({
                couponId: coupon?.couponId ?? '',
                couponDescription: coupon?.couponDescription ?? '',
                percentDiscount: coupon?.percentDiscount ?? 1,
            });
        }
    }, [open, coupon, reset]);
    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>
                {coupon
                    ? `Edit Coupon for ${restaurant?.name}`
                    : `Add Coupon for ${restaurant?.name}`}
            </DialogTitle>
            <DialogContent>
                <DialogForm
                    onSubmit={(event) =>
                        void handleSubmit(handleFormSubmit)(event)
                    }
                >
                    <TextField
                        label="Coupon ID"
                        fullWidth
                        {...register('couponId')}
                        error={Boolean(errors.couponId)}
                        helperText={errors.couponId?.message}
                    />

                    <TextField
                        label="Description"
                        fullWidth
                        {...register('couponDescription')}
                        error={Boolean(errors.couponDescription)}
                        helperText={errors.couponDescription?.message}
                    />

                    <TextField
                        fullWidth
                        label="Percentage Discount"
                        {...register('percentDiscount', {
                            valueAsNumber: true,
                        })}
                        error={Boolean(errors.percentDiscount)}
                        helperText={errors.percentDiscount?.message}
                    />
                    <DialogActions>
                        <Button onClick={onClose}>Cancel</Button>

                        <Button type="submit" variant="contained">
                            Add Coupon
                        </Button>
                    </DialogActions>
                </DialogForm>
            </DialogContent>
        </Dialog>
    );
};
