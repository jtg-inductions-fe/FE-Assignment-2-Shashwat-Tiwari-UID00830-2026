/**
 * This file contains all the styles for the orders component
 */

import { AccordionDetails, Box, styled, Typography } from '@mui/material';

export const OrderContainer = styled(Box)(({ theme }) => ({
    maxWidth: theme.typography.pxToRem(1500),
    margin: '0 auto',
    marginTop: theme.spacing(10),
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(5),
}));

export const AccordianContainer = styled(AccordionDetails)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: theme.spacing(2),
    padding: theme.spacing(3),
    borderTop: theme.borders.Border,
    [theme.breakpoints.up('md')]: {
        gridTemplateColumns: '1fr 1fr',
        gap: theme.spacing(10),
    },
}));

export const DetailsSection = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
}));

export const SectionTitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.pxToRem(13),
    fontWeight: theme.typography.fontWeightBold,
    color: theme.palette.text.secondary,
}));

export const InfoRow = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
});

export const ItemsList = styled('ul')(({ theme }) => ({
    padding: theme.spacing(1, 2),
    borderRadius: theme.shape.borderRadius,
}));

export const ItemRow = styled('li')(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    padding: theme.spacing(1, 0),
}));

export const TotalRow = styled(InfoRow)(({ theme }) => ({
    paddingTop: theme.spacing(2),
    borderTop: theme.borders.Border,
}));
