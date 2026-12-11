/**
 * This file contains the styled components for the order Timeline component
 */
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const TimelineContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(10),
}));

export const TimelineRow = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'flex-start',
    gap: theme.spacing(4),
}));

export const CompletedIndicator = styled(Box)(({ theme }) => ({
    height: theme.typography.pxToRem(16),
    width: theme.typography.pxToRem(16),
    borderRadius: theme.customShape.circularBorderRadius,
    border: theme.borders.GreenBorder,
    backgroundColor: theme.palette.success.main,
}));

export const PendingIndicator = styled(Box)(({ theme }) => ({
    height: theme.typography.pxToRem(16),
    width: theme.typography.pxToRem(16),
    borderRadius: theme.customShape.circularBorderRadius,
    border: theme.borders.GreyBorder,
}));

export const RejectedIndicator = styled(Box)(({ theme }) => ({
    width: theme.typography.pxToRem(16),
    height: theme.typography.pxToRem(16),
    borderRadius: theme.customShape.circularBorderRadius,
    border: theme.borders.RedBorder,
    backgroundColor: theme.palette.error.main,
}));

export const CompletedConnector = styled(Box)(({ theme }) => ({
    width: theme.typography.pxToRem(2),
    height: theme.typography.pxToRem(40),
    marginLeft: theme.spacing(1.75),
    backgroundColor: theme.palette.success.main,
}));

export const PendingConnector = styled(Box)(({ theme }) => ({
    width: theme.typography.pxToRem(2),
    height: theme.typography.pxToRem(40),
    marginLeft: theme.spacing(1.75),
    backgroundColor: theme.palette.grey[400],
}));

export const CompletedStatusText = styled(Typography)(({ theme }) => ({
    fontWeight: theme.typography.fontWeightBold,
    color: theme.palette.text.primary,
}));

export const PendingStatusText = styled(Typography)(({ theme }) => ({
    fontWeight: theme.typography.fontWeightRegular,
    color: theme.palette.text.secondary,
}));

export const RejectedStatusText = styled(Typography)(({ theme }) => ({
    fontWeight: theme.typography.fontWeightBold,
    color: theme.palette.error.main,
}));

export const OwnerTimelineActions = styled(Box)(({ theme }) => ({
    display: 'flex',
    gap: theme.spacing(4),
}));
