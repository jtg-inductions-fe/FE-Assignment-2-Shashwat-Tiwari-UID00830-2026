import { Box, styled, Typography } from '@mui/material';

export const QtyControl = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    border: theme.borders.Border,
    borderRadius: theme.customShape.borderRadius,
}));

export const Qty = styled(Typography)(({ theme }) => ({
    minWidth: theme.spacing(4),
    textAlign: 'center',
    fontWeight: theme.typography.fontWeightMedium,
}));
