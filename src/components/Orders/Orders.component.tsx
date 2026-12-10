/**
 * This file contains the Order component which renders the Multiple order menus
 */
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Accordion, AccordionSummary, Box, Typography } from '@mui/material';

import { EmptyState } from '@/components';
import { OrderComponentProps } from '@/components';
import {
    AccordianContainer,
    DetailsSection,
    InfoRow,
    ItemRow,
    ItemsList,
    OrderContainer,
    OrderDetailsContainer,
    SectionTitle,
    StatusText,
    TotalRow,
} from '@/components/Orders/Order.styles';
import { OrderTimelineContainer } from '@/containers';
import { formatDate } from '@/utils/hours';
export const Orders = ({ orders, user }: OrderComponentProps) => {
    if (orders.length === 0) {
        return (
            <OrderContainer>
                <Typography variant="h3" component="h1" color="primary">
                    My Orders
                </Typography>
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
                            <OrderDetailsContainer>
                                <Typography
                                    variant="body1"
                                    color="primary"
                                    fontWeight="Bold"
                                >
                                    {order.restaurantName}
                                </Typography>
                                <StatusText
                                    label={order.status}
                                    status={order.status}
                                    variant="filled"
                                />
                            </OrderDetailsContainer>
                            <Typography>Order: #{order.id}</Typography>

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
                                    <Typography color="text.primary">
                                        Customer
                                    </Typography>
                                    <Typography fontWeight="Bold">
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
                                <Typography fontWeight={400}>
                                    Item Total
                                </Typography>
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
                                    Grand Total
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
