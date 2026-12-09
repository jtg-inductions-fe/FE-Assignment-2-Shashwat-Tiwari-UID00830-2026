/**
 * This file contains the styles for the Restaurant details page
 */
import { Box, IconButton, Typography } from '@mui/material';
import { styled } from '@mui/material';

export const PageRoot = styled('section')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(3),
    [theme.breakpoints.up('md')]: {
        gap: theme.spacing(6),
    },
}));

export const Address = styled(Typography)(({ theme }) => ({
    ...theme.mixins.lineClamp(2),
}));

export const Banner = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    minHeight: theme.spacing(100),
    border: theme.borders.Border,
    backgroundColor: theme.palette.secondary.dark,
    boxShadow: theme.shadows[23],
    [theme.breakpoints.up('md')]: {
        borderRadius: theme.customShape.borderRadius,
        margin: theme.spacing(10, 20),
        alignItems: 'center',
        flexDirection: 'row',
    },
}));

export const BannerImage = styled('img')(({ theme }) => ({
    height: 180,
    objectFit: 'cover',
    [theme.breakpoints.up('md')]: {
        flex: '0.4',
        height: 280,
        borderRadius: theme.customShape.borderRadius,
        margin: theme.spacing(10),
    },
}));

export const BannerInfo = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(3),
    color: theme.palette.secondary.contrastText,
    [theme.breakpoints.up('md')]: {
        flex: '0.6',
        height: 280,
        justifyContent: 'space-between',
    },
}));

export const Section = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(4),
    margin: theme.spacing(4, 5),
    [theme.breakpoints.up('md')]: {
        margin: theme.spacing(2, 20),
    },
}));

export const ItemGrid = styled(Box)(({ theme }) => ({
    display: 'grid',
    gap: theme.spacing(5),
    gridTemplateColumns: '1fr',
    [theme.breakpoints.up('sm')]: {
        gridTemplateColumns: 'repeat(2,1fr)',
    },
    [theme.breakpoints.up('md')]: {
        gridTemplateColumns: 'repeat(3,1fr)',
    },
    [theme.breakpoints.up('lg')]: {
        gridTemplateColumns: 'repeat(4,1fr)',
    },
}));

export const MenuHeader = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(3),
    margin: theme.spacing(4, 5),
    [theme.breakpoints.up('md')]: {
        margin: theme.spacing(2, 20),
    },
}));

export const Details = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    [theme.breakpoints.up('md')]: {
        marginLeft: theme.spacing(1),
    },
}));

export const BannerActions = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: theme.spacing(3),
    marginTop: theme.spacing(2),
}));

export const Rating = styled(Typography)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
}));

export const NameContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    marginRight: theme.spacing(2),
}));

export const EditButtonText = styled('span')(({ theme }) => ({
    display: 'none',
    [theme.breakpoints.up('lg')]: {
        display: 'inline-block',
    },
}));

export const IconButtonContainer = styled(IconButton)(({ theme }) => ({
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    height: theme.typography.pxToRem(40),
    width: theme.typography.pxToRem(40),
    borderRadius: theme.customShape.circularBorderRadius,
    '&:hover': {
        backgroundColor: theme.palette.primary.dark,
    },
}));

export const ButtonContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    gap: theme.spacing(10),
}));

export const Toolkit = styled(Box)(({ theme }) => ({
    display: 'flex',
    gap: theme.spacing(4),
    alignItems: 'center',
    [theme.breakpoints.up('md')]: {
        position: 'relative',
        top: -60,
    },
}));
