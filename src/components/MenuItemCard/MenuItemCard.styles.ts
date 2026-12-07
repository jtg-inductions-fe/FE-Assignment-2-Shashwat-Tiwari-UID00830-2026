/**
 * This file contains the styled components for the MenuItem card.
 */

import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material';

export const CardBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    border: theme.borders.Border,
    borderRadius: theme.customShape.borderRadius,
    backgroundColor: theme.palette.background.default,
}));

export const CardImage = styled('img')(() => ({
    display: 'block',
    width: '100%',
    objectFit: 'cover',
}));

export const CardBody = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    gap: theme.spacing(1),
    padding: theme.spacing(3),
}));

export const Name = styled(Typography)(({ theme }) => ({
    ...theme.mixins.lineClamp(1),
    fontWeight: theme.typography.fontWeightMedium,
}));

export const Description = styled(Typography)(({ theme }) => ({
    ...theme.mixins.lineClamp(2),
    color: theme.palette.text.secondary,
}));

export const FoodTypeLabel = styled('span', {
    shouldForwardProp: (prop) => prop !== 'isVeg',
})<{ isVeg: boolean }>(({ theme, isVeg }) => ({
    color: isVeg ? theme.palette.success.main : theme.palette.error.main,
    fontWeight: theme.typography.fontWeightMedium,
}));

export const Footer = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    marginTop: 'auto',
    paddingTop: theme.spacing(2),
}));

export const OutOfStock = styled(Typography)(({ theme }) => ({
    color: theme.palette.error.main,
    fontWeight: theme.typography.fontWeightMedium,
}));

export const OwnerActions = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(1, 2, 1, 3),
    borderTop: theme.borders.Border,
}));
