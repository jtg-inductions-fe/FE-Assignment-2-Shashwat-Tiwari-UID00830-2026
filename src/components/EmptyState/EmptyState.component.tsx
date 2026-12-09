/**
 * This file contains the Reusable Empty state stylings
 */
import { Box, styled } from '@mui/material';

export const EmptyState = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing(3),
    padding: theme.spacing(6, 0),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));
