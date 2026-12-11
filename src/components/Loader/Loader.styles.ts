import { Box, styled } from '@mui/material';

export const PageLoaderContainer = styled(Box)(({ theme }) => ({
    ...theme.mixins.flexCenter(),
    minHeight: '80vh',
    padding: theme.spacing(3),
}));
