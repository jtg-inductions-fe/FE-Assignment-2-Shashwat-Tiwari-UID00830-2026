/**
 * This file contains the routes of the entire page.
 */
import { useSelector } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';

import {
    CART_ROUTE,
    COUPONS_ROUTE,
    DISCOVER_ROUTE,
    LOGIN_ROUTE,
    ORDERS_ROUTE,
    REGISTER_ROUTE,
} from '@/constant/index';
import { Layout } from '@/layouts/Layout';
import { Cart } from '@/pages/Cart/Cart.page';
import { CouponsPage } from '@/pages/Coupons/Coupons.page';
import { DiscoverPage } from '@/pages/Discover/Discover.page';
import { LoginPage } from '@/pages/Login/Login.page';
import { NotFoundPage } from '@/pages/NotFound/NotFound.page';
import { Orders } from '@/pages/Orders/Orders.page';
import { RegisterPage } from '@/pages/Register/Register.page';
import { RestaurantDetailsPage } from '@/pages/RestaurantDetails/RestaurantDetails.page';
import { ProtectedRoute } from '@/routes/ProtectedRoutes';
import { PublicRoute } from '@/routes/PublicRoutes';
import { RootState } from '@/state/store';

export const AppRoutes = () => {
    const isAuthenticated = useSelector(
        (state: RootState) => state.auth.user !== null,
    );
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route
                    index
                    element={
                        <Navigate
                            to={isAuthenticated ? DISCOVER_ROUTE : LOGIN_ROUTE}
                            replace
                        />
                    }
                />
                <Route element={<PublicRoute />}>
                    <Route path={LOGIN_ROUTE} element={<LoginPage />} />
                    <Route path={REGISTER_ROUTE} element={<RegisterPage />} />
                </Route>
                <Route element={<ProtectedRoute />}>
                    <Route path={DISCOVER_ROUTE} element={<DiscoverPage />} />
                    <Route
                        path={`${DISCOVER_ROUTE}/:id`}
                        element={<RestaurantDetailsPage />}
                    />
                    <Route path={ORDERS_ROUTE} element={<Orders />} />
                </Route>
                <Route element={<ProtectedRoute allowedRoles={['Customer']} />}>
                    <Route path={CART_ROUTE} element={<Cart />} />
                </Route>
                <Route element={<ProtectedRoute allowedRoles={['Owner']} />}>
                    <Route
                        path={`${DISCOVER_ROUTE}/:id${COUPONS_ROUTE}`}
                        element={<CouponsPage />}
                    />
                </Route>
            </Route>
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
};
