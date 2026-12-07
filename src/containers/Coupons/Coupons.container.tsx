import { useDispatch, useSelector } from 'react-redux';

import { CouponsComponent } from '@/components/Coupons/Coupons.component';
import {
    addCoupons,
    deleteCoupons,
    updateCoupons,
} from '@/state/slices/couponSlice';
import { RootState } from '@/state/store';
import { Coupon } from '@/state/types/couponSlice.types';

export const CouponsContainer = () => {
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.auth.user);
    const restaurants = useSelector(
        (state: RootState) => state.restaurants.items,
    );
    const coupons = useSelector((state: RootState) => state.coupons.Coupons);

    const ownerRestaurants = restaurants.filter(
        (restaurant) => restaurant.ownerId === user?.id,
    );
    const ownerRestaurantIds = ownerRestaurants.map(
        (ownerRestaurant) => ownerRestaurant.id,
    );

    const onwerCoupons = coupons.filter((coupon) =>
        ownerRestaurantIds.includes(coupon.restaurantId),
    );
    const handleAddCoupon = (coupon: Coupon) => {
        dispatch(addCoupons(coupon));
    };
    const handleUpdateCoupon = (coupon: Coupon) => {
        dispatch(updateCoupons(coupon));
    };
    const handleDeleteCoupon = (coupon: Coupon) => {
        dispatch(deleteCoupons(coupon));
    };
    return (
        <CouponsComponent
            coupons={onwerCoupons}
            restaurants={ownerRestaurants}
            addCoupon={handleAddCoupon}
            updateCoupon={handleUpdateCoupon}
            deleteCoupon={handleDeleteCoupon}
        />
    );
};
