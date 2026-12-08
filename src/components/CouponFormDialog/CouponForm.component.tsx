import { useEffect } from 'react';

import { useForm } from 'react-hook-form';

import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    MenuItem,
    TextField,
} from '@mui/material';

import { CouponFormProps } from '@/components';
import { DialogForm } from '@/components/RestaurantFormDialog/RestaurantFormDialog.styles';
import {
    CouponFormValues,
    couponSchema,
} from '@/validations/couponValidations';

import { zodResolver } from '@hookform/resolvers/zod';

export const CouponFormDialog = ({
    open,
    restaurants,
    onClose,
    onSubmit,
    coupon,
}: CouponFormProps) => {
    const EMPTY_VALUES: CouponFormValues = {
        restaurantId: '',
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
            ...data,
            id: coupon?.id ?? `c${Date.now()}`,
        };
        onSubmit(couponData);
        onClose();
    };
    useEffect(() => {
        if (open) {
            reset({
                restaurantId: coupon?.restaurantId ?? '',
                couponId: coupon?.couponId ?? '',
                couponDescription: coupon?.couponDescription ?? '',
                percentDiscount: coupon?.percentDiscount ?? 1,
            });
        }
    }, [open, coupon, reset]);
    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>{coupon ? 'Edit Coupon' : 'Add Coupon'}</DialogTitle>
            <DialogContent>
                <DialogForm
                    onSubmit={(event) =>
                        void handleSubmit(handleFormSubmit)(event)
                    }
                >
                    <TextField
                        select
                        fullWidth
                        label="Restaurant"
                        {...register('restaurantId')}
                        error={Boolean(errors.restaurantId)}
                        helperText={errors.restaurantId?.message}
                    >
                        {restaurants.map((restaurant) => (
                            <MenuItem key={restaurant.id} value={restaurant.id}>
                                {restaurant.name}
                            </MenuItem>
                        ))}
                    </TextField>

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
