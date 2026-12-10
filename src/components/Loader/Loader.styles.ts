import { Box, styled } from '@mui/material';

export const PageLoaderContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flex: 1,
    minHeight: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing(3),
}));
