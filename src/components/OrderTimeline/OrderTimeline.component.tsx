/**
 * This file contains the reusable Order component
 */

import { Box, Button } from '@mui/material';

import {
    CompletedConnector,
    CompletedIndicator,
    CompletedStatusText,
    OwnerTimelineActions,
    PendingConnector,
    PendingIndicator,
    PendingStatusText,
    RejectedIndicator,
    RejectedStatusText,
    TimelineContainer,
    TimelineRow,
} from '@/components/OrderTimeline/OrderTimeline.styles';
import { OrderTimelineProps } from '@/components/OrderTimeline/OrderTimeline.types';
import type { OrderStatus } from '@/state/types/orderSlice.types';
import { ORDER_FLOW } from '@/utils/orderStatus';

export const OrderTimeline = ({
    status,
    isOwner,
    onStatusChange,
}: OrderTimelineProps) => {
    const currentIndex = ORDER_FLOW.indexOf(status);
    const getNextStatus = (): OrderStatus | null => {
        if (status === 'Pending') return 'Accepted';
        if (status === 'Accepted') return 'Preparing';
        if (status === 'Preparing') return 'Out for delivery';
        if (status === 'Out for delivery') return 'Delivered';
        return null;
    };
    const nextStatus = getNextStatus();
    if (status === 'Rejected') {
        return (
            <TimelineContainer>
                <Box>
                    <TimelineRow>
                        <Box>
                            <CompletedIndicator />
                            <CompletedConnector />
                        </Box>
                        <CompletedStatusText>Pending</CompletedStatusText>
                    </TimelineRow>
                    <TimelineRow>
                        <RejectedIndicator />
                        <RejectedStatusText>Rejected</RejectedStatusText>
                    </TimelineRow>
                </Box>
            </TimelineContainer>
        );
    }
    return (
        <TimelineContainer>
            {isOwner && status !== 'Delivered' && (
                <Box>
                    {status === 'Pending' && (
                        <OwnerTimelineActions>
                            <Button
                                variant="contained"
                                color="success"
                                onClick={() => onStatusChange('Accepted')}
                            >
                                Accept Order
                            </Button>

                            <Button
                                variant="outlined"
                                color="error"
                                onClick={() => onStatusChange('Rejected')}
                            >
                                Reject Order
                            </Button>
                        </OwnerTimelineActions>
                    )}
                    {status !== 'Pending' && nextStatus && (
                        <Button
                            variant="contained"
                            onClick={() => onStatusChange(nextStatus)}
                        >
                            Mark as {nextStatus}
                        </Button>
                    )}
                </Box>
            )}
            <Box>
                {ORDER_FLOW.map((item, index) => {
                    const completed = index <= currentIndex;
                    return (
                        <TimelineRow key={item}>
                            <Box>
                                {completed ? (
                                    <CompletedIndicator />
                                ) : (
                                    <PendingIndicator />
                                )}
                                {index !== ORDER_FLOW.length - 1 &&
                                    (completed ? (
                                        <CompletedConnector />
                                    ) : (
                                        <PendingConnector />
                                    ))}
                            </Box>
                            {completed ? (
                                <CompletedStatusText>
                                    {item}
                                </CompletedStatusText>
                            ) : (
                                <PendingStatusText>{item}</PendingStatusText>
                            )}
                        </TimelineRow>
                    );
                })}
            </Box>
        </TimelineContainer>
    );
};
