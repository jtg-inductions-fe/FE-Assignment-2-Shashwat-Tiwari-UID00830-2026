/**
 * This file contains all the stylings for the Order component
 */

import { Box, ButtonBase } from '@mui/material';
import { styled } from '@mui/material/styles';

export const RowRoot = styled(Box)(({ theme }) => ({
    overflow: 'hidden',
    border: theme.borders.Border,
    borderRadius: theme.customShape.borderRadius,
    backgroundColor: theme.palette.background.default,
}));

export const RowHeader = styled(ButtonBase)(({ theme }) => ({
    display: 'flex',
    flexWrap: 'wrap',
    alignItem: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    padding: theme.spacing(3),
    textAlign: 'left',
}));

export const Info = styled('span')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.5),
}));
