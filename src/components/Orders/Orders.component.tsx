/**
 * This file contains the Order component which renders the Multiple order menus
 */
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Accordion, AccordionSummary, Box, Typography } from '@mui/material';

import { EmptyState } from '@/components/EmptyState/EmptyState.component';
import {
    AccordianContainer,
    DetailsSection,
    InfoRow,
    ItemRow,
    ItemsList,
    OrderContainer,
    SectionTitle,
    StatusText,
    TotalRow,
} from '@/components/Orders/Order.styles';
import { OrderComponentProps } from '@/components/Orders/Orders.types';
import { OrderTimelineContainer } from '@/containers/OrderTimeline/OrderTimeline.container';
import { formatDate } from '@/utils/hours';
export const Orders = ({ orders, user }: OrderComponentProps) => {
    if (orders.length === 0) {
        return (
            <OrderContainer>
                <Typography variant="h3">My Orders</Typography>
                <EmptyState>You do not have any orders yet.</EmptyState>
            </OrderContainer>
        );
    }

    return (
        <OrderContainer>
            <Typography variant="h3" component="h1" color="primary">
                My Orders
            </Typography>

            {orders.map((order) => (
                <Accordion key={order.id}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Box width="100%">
                            <Typography>Order: #{order.id}</Typography>

                            <Typography variant="body1">
                                {order.restaurantName}
                            </Typography>

                            <StatusText variant="body1" status={order.status}>
                                Status: {order.status}
                            </StatusText>

                            <InfoRow>
                                <Typography color="text.secondary">
                                    {formatDate(order.createdAt)}
                                </Typography>

                                <Typography fontWeight={600}>
                                    ₹{order.finalTotal - order.discountAmount}
                                </Typography>
                            </InfoRow>
                        </Box>
                    </AccordionSummary>

                    <AccordianContainer>
                        <DetailsSection>
                            <SectionTitle>Order Details</SectionTitle>
                            {user?.role === 'Owner' && (
                                <InfoRow>
                                    <Typography color="text.secondary">
                                        Customer
                                    </Typography>
                                    <Typography fontWeight={500}>
                                        {order.customerName}
                                    </Typography>
                                </InfoRow>
                            )}

                            <Typography color="text.secondary">
                                Ordered Items
                            </Typography>
                            <ItemsList>
                                {order.items.map((item) => (
                                    <ItemRow key={item.itemId}>
                                        <Typography>{item.name}</Typography>
                                        <Typography>
                                            x {item.quantity}
                                        </Typography>
                                    </ItemRow>
                                ))}
                            </ItemsList>
                            <InfoRow>
                                <Typography fontWeight={400}>Total</Typography>
                                <Typography fontWeight={400}>
                                    ₹{order.itemTotal}
                                </Typography>
                            </InfoRow>
                            <InfoRow>
                                <Typography fontWeight={400}>
                                    Booking Fee
                                </Typography>
                                <Typography fontWeight={400}>
                                    ₹{order.bookingFee}
                                </Typography>
                            </InfoRow>
                            <InfoRow>
                                <Typography fontWeight={400}>
                                    Discount
                                </Typography>
                                <Typography fontWeight={400}>
                                    -₹{order.discountAmount}
                                </Typography>
                            </InfoRow>
                            <TotalRow>
                                <Typography fontWeight={600}>
                                    SubTotal
                                </Typography>
                                <Typography fontWeight={600}>
                                    ₹{order.finalTotal - order.discountAmount}
                                </Typography>
                            </TotalRow>
                        </DetailsSection>

                        <DetailsSection>
                            <SectionTitle>Order Progress</SectionTitle>
                            <OrderTimelineContainer
                                orderId={order.id}
                                status={order.status}
                            />
                        </DetailsSection>
                    </AccordianContainer>
                </Accordion>
            ))}
        </OrderContainer>
    );
};
