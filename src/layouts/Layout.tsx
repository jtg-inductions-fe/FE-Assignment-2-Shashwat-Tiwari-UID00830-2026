/**
 * This file contains the Layout of the entire page.
 */
import { Outlet, useLocation } from 'react-router-dom';

import { ErrorBoundary } from '@/components/ErrorBoundary/ErrorBoundary.component';
import { Header } from '@/components/Header/Header.component';

export const Layout = () => {
    const location = useLocation();
    return (
        <>
            <Header />
            <ErrorBoundary key={location.pathname}>
                <main>
                    <Outlet />
                </main>
            </ErrorBoundary>
        </>
    );
};
