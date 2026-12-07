/**
 * This file contains the styling for Error Boundaries
 */
import { Alert, styled } from '@mui/material';

export const ErrorContainer = styled('div')(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    padding: theme.spacing(3),
}));

export const ErrorAlert = styled(Alert)(({ theme }) => ({
    width: '100%',
    maxWidth: theme.typography.pxToRem(500),
    borderRadius: theme.shape.borderRadius,
}));
