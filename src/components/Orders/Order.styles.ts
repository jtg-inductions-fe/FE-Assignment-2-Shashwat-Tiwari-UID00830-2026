/**
 * This file contains all the styles for the orders component
 */

import { AccordionDetails, Box, Chip, styled, Typography } from '@mui/material';

export const OrderContainer = styled(Box)(({ theme }) => ({
    maxWidth: theme.typography.pxToRem(1500),
    margin: '0 auto',
    marginTop: theme.spacing(10),
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(5),
}));

export const StatusText = styled(Chip)<{ status: string }>(
    ({ theme, status }) => ({
        color:
            status === 'Pending'
                ? theme.palette.warning.main
                : status === 'Rejected'
                  ? theme.palette.error.main
                  : status === 'Delivered'
                    ? theme.palette.success.main
                    : theme.palette.primary.main,
    }),
);

export const AccordianContainer = styled(AccordionDetails)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: theme.spacing(2),
    padding: theme.spacing(3),
    borderTop: theme.borders.Border,
    [theme.breakpoints.up('md')]: {
        gridTemplateColumns: '1fr 1fr',
        gap: theme.spacing(20),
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
    color: theme.palette.text.primary,
}));

export const InfoRow = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
});

export const ItemsList = styled('ul')(({ theme }) => ({
    padding: theme.spacing(1, 2),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.grey[200],
}));

export const ItemRow = styled('li')(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    padding: theme.spacing(1),
}));

export const TotalRow = styled(InfoRow)(({ theme }) => ({
    paddingTop: theme.spacing(2),
    borderTop: theme.borders.Border,
}));

export const OrderDetailsContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    gap: theme.spacing(4),
}));
