/**
 * This file contains the Styled components of the Form component.
 */

import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const PageRoot = styled('div')(({ theme }) => ({
    ...theme.mixins.flexCenter(),
    padding: theme.spacing(4, 2),
    backgroundColor: theme.palette.background.default,
    minHeight: '80vh',
}));

export const FormCard = styled(Box)(({ theme }) => ({
    ...theme.mixins.flexCenter(),
    flexDirection: 'column',
    gap: theme.spacing(5),
    width: '100%',
    maxWidth: theme.typography.pxToRem(600),
    height: 'auto',
    maxHeight: theme.typography.pxToRem(800),
    padding: theme.spacing(4, 3),
    backgroundColor: theme.palette.primary.contrastText,
    boxShadow: theme.shadows[4],
    [theme.breakpoints.up('sm')]: {
        padding: theme.spacing(5),
        border: theme.borders.Border,
        borderRadius: theme.customShape.borderRadius,
    },
}));

export const Title = styled(Typography)(({ theme }) => ({
    color: theme.palette.primary.main,
}));

export const Subtitle = styled(Typography)(({ theme }) => ({
    marginTop: theme.spacing(1),
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(4),
}));

export const Form = styled('form')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(5),
    width: '80%',
}));

export const FooterText = styled(Typography)(({ theme }) => ({
    marginTop: theme.spacing(3),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));
