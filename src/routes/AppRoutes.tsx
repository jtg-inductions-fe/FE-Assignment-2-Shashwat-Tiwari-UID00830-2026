/**
 * This file contains the routes of the entire page.
 */
import { lazy } from 'react';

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
import { ProtectedRoute } from '@/routes/ProtectedRoutes';
import { PublicRoute } from '@/routes/PublicRoutes';
import { RootState } from '@/state/store';

const Cart = lazy(() => import('../pages/Cart'));
const CouponsPage = lazy(() => import('../pages/Coupons'));
const DiscoverPage = lazy(() => import('../pages/Discover'));
const LoginPage = lazy(() => import('../pages/Login'));
const NotFoundPage = lazy(() => import('../pages/NotFound'));
const Orders = lazy(() => import('../pages/Orders'));
const RegisterPage = lazy(() => import('../pages/Register'));
const RestaurantDetailsPage = lazy(() => import('../pages/RestaurantDetails'));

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
