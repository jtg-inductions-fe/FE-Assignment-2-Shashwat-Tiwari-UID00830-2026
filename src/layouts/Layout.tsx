/**
 * This file contains the Layout of the entire page.
 */
import { Suspense } from 'react';

import { Outlet, useLocation } from 'react-router-dom';

import { PageLoader } from '@/components';
import { ErrorBoundary } from '@/components/ErrorBoundary/ErrorBoundary.component';
import { Header } from '@/components/Header/Header.component';

export const Layout = () => {
    const location = useLocation();
    return (
        <>
            <Header />
            <ErrorBoundary key={location.pathname}>
                <Suspense fallback={<PageLoader />}>
                    <main>
                        <Outlet />
                    </main>
                </Suspense>
            </ErrorBoundary>
        </>
    );
};
