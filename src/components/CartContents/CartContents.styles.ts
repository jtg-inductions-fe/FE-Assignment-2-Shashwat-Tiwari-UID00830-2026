/**
 * This file contains the styled components for the cartcontents component
 */

import { Link } from 'react-router-dom';

import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const Cart = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing(4, 2),
    width: '100%',
    maxWidth: theme.typography.pxToRem(640),
    margin: '0 auto',
    maxHeight: theme.typography.pxToRem(600),
    backgroundColor: theme.palette.background.default,
    gap: theme.spacing(10),
}));
export const ItemContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(5),
    overflowY: 'auto',
    minHeight: theme.typography.pxToRem(650),
    borderBottom: theme.borders.Border,
}));
export const Heading = styled(Typography)(({ theme }) => ({
    color: theme.palette.primary.main,
    fontWeight: theme.typography.fontWeightMedium,
}));

export const Line = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(3),
    border: theme.borders.Border,
    borderRadius: theme.customShape.borderRadius,
}));

export const LineTop = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
}));

export const ItemName = styled(Typography)(({ theme }) => ({
    fontWeight: theme.typography.fontWeightMedium,
}));

export const Muted = styled(Typography)(({ theme }) => ({
    color: theme.palette.text.secondary,
}));

export const LineBottom = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
}));

export const QtyControl = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    border: theme.borders.Border,
    borderRadius: theme.customShape.borderRadius,
}));

export const Qty = styled(Typography)(({ theme }) => ({
    minWidth: theme.spacing(8),
    textAlign: 'center',
    fontWeight: theme.typography.fontWeightMedium,
}));

export const StockWarning = styled(Typography)(({ theme }) => ({
    color: theme.palette.error.main,
}));

export const Summary = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
}));

export const SummaryRow = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
}));

export const BackLink = styled(Link)(({ theme }) => ({
    color: theme.palette.primary.main,
    textDecoration: 'none',
    '&:hover': { textDecoration: 'underline' },
}));

export const Title = styled(Typography)(({ theme }) => ({
    color: theme.palette.primary.main,
}));
