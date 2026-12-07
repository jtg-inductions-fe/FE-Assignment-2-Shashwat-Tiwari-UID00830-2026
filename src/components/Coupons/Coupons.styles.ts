import { Box, styled } from '@mui/material';
import { Card, Chip, Typography } from '@mui/material';

export const Page = styled(Box)(({ theme }) => ({
    maxWidth: theme.spacing(300),
    margin: '0 auto',
    marginTop: theme.spacing(10),
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(5),
}));

export const CouponsPageHeader = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(4),
}));

export const CouponCard = styled(Card)(({ theme }) => ({
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    padding: theme.spacing(1.5, 2),
    borderRadius: theme.customShape.borderRadius,
}));

export const CouponContent = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.75),
    flex: 1,
}));

export const CouponHeader = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing(1),
}));

export const DiscountChip = styled(Chip)(({ theme }) => ({
    height: theme.typography.pxToRem(24),
    fontSize: theme.typography.pxToRem(12),
    fontWeight: theme.typography.fontWeightBold,
    letterSpacing: theme.typography.pxToRem(0.5),
    borderRadius: theme.typography.pxToRem(12),
}));

export const CouponMeta = styled(Typography)(({ theme }) => ({
    color: theme.palette.text.disabled,
    fontSize: theme.typography.pxToRem(13),
}));

export const CouponActions = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
}));

export const CouponContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(4),
}));
