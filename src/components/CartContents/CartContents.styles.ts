/**
 * This file contains the styled components for the cartcontents component
 */
import { AccordionDetails, Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const Cart = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    [theme.breakpoints.up('md')]: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
}));
export const ItemContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(5),
    overflowY: 'auto',
    borderBottom: theme.borders.Border,
    maxHeight: theme.typography.pxToRem(500),
    [theme.breakpoints.up('md')]: {
        borderBottom: 'none',
        height: 'auto',
        maxHeight: theme.typography.pxToRem(770),
    },
}));
export const Heading = styled(Typography)(({ theme }) => ({
    color: theme.palette.secondary.dark,
    fontWeight: theme.typography.fontWeightBold,
    borderBottom: theme.borders.Border,
}));

export const Line = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    padding: theme.spacing(3),
    border: theme.borders.Border,
    borderRadius: theme.customShape.borderRadius,
}));
export const LineImage = styled('img')(({ theme }) => ({
    width: theme.spacing(20),
    height: theme.spacing(20),
    borderRadius: theme.customShape.borderRadius,
    [theme.breakpoints.up('md')]: {
        width: theme.spacing(30),
        height: theme.spacing(30),
    },
}));
export const LineDetails = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    gap: theme.spacing(2),
    padding: theme.spacing(3),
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
    minWidth: theme.spacing(4),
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

export const Title = styled(Typography)(({ theme }) => ({
    color: theme.palette.primary.main,
}));

export const CartDetails = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing(4, 2),
    width: '100%',
    maxWidth: theme.typography.pxToRem(900),
    gap: theme.spacing(10),
    backgroundColor: theme.palette.background.default,
}));

export const CartSummary = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignSelf: 'flex-start',
    gap: theme.spacing(10),
    padding: theme.spacing(6, 10),
    width: '100%',
    borderRadius: theme.customShape.borderRadius,
    backgroundColor: theme.palette.background.default,
    [theme.breakpoints.up('md')]: {
        marginTop: theme.spacing(40),
        maxWidth: theme.typography.pxToRem(500),
    },
    [theme.breakpoints.up('xl')]: {
        border: theme.borders.Border,
    },
}));

export const RestaurantName = styled('span')(({ theme }) => ({
    color: theme.palette.primary.main,
}));

export const TotalRow = styled(SummaryRow)(({ theme }) => ({
    paddingTop: theme.spacing(2),
    borderTop: theme.borders.Border,
    fontWeight: theme.typography.fontWeightMedium,
}));

export const CouponContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    border: theme.borders.Border,
    padding: theme.spacing(2, 4),
    borderRadius: theme.customShape.borderRadius,
}));
export const CouponsList = styled(AccordionDetails)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(4),
    maxHeight: theme.typography.pxToRem(400),
    overflowY: 'auto',
}));
export const CouponInfo = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.5),
    flex: 1,
}));

export const CouponCode = styled(Typography)(({ theme }) => ({
    padding: theme.spacing(0.25, 1),
    color: theme.palette.primary.main,
    fontWeight: theme.typography.fontWeightBold,
    fontSize: theme.typography.pxToRem(13),
    letterSpacing: theme.typography.pxToRem(1),
    textTransform: 'uppercase',
}));

export const CouponDescription = styled(Typography)(({ theme }) => ({
    padding: theme.spacing(0.25, 1),
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(14),
}));

export const CouponDiscount = styled(Typography)(({ theme }) => ({
    padding: theme.spacing(0.25, 1),

    color: theme.palette.success.main,
    fontWeight: theme.typography.fontWeightBold,
    fontSize: theme.typography.pxToRem(14),
}));

export const BtnContainer = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
}));
