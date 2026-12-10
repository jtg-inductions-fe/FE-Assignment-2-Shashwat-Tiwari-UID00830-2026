/**
 * This file contains the reusable loader component
 */
import { CircularProgress } from '@mui/material';

import { PageLoaderContainer } from './Loader.styles';

export const PageLoader = () => (
    <PageLoaderContainer>
        <CircularProgress
            size={32}
            thickness={4}
            color="primary"
            aria-hidden="true"
        />
    </PageLoaderContainer>
);
