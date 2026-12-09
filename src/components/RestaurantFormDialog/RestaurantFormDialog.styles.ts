/**
 * This file contains the styles for the Restaurant Form Dialog
 */

import { styled } from '@mui/material/styles';

import { typography } from '@/theme/foundations';

export const DialogForm = styled('form')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(4),
    paddingTop: theme.spacing(2),
    maxHeight: typography.typographyUtil.pxToRem(650),
    width: typography.typographyUtil.pxToRem(250),
    borderRadius: theme.customShape.borderRadius,
    [theme.breakpoints.up('md')]: {
        width: typography.typographyUtil.pxToRem(400),
    },
}));
