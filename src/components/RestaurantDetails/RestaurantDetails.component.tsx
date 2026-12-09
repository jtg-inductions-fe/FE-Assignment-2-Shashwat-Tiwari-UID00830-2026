/**
 * This file contains the rendering logic and UI for the restaurant details page
 */

import { useState } from 'react';

import { useDispatch } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';

import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import StarIcon from '@mui/icons-material/Star';
import { Alert, Button, Snackbar, Typography } from '@mui/material';

import { ConfirmDialog } from '@/components';
import { EmptyState } from '@/components';
import { MenuItemCard } from '@/components';
import { MenuItemFormDialog } from '@/components';
import { RestaurantDetailsProps } from '@/components';
import { RestaurantFormDialog } from '@/components';
import {
    Address,
    Banner,
    BannerActions,
    BannerImage,
    BannerInfo,
    Details,
    IconButtonContainer,
    ItemGrid,
    MenuHeader,
    NameContainer,
    PageRoot,
    Rating,
    Section,
    Toolkit,
} from '@/components/RestaurantDetails/RestaurantDetails.styles';
import { COUPONS_ROUTE, DISCOVER_ROUTE } from '@/constant';
import { deleteMenuItem } from '@/state/slices/menuSlice';
import { MenuItem } from '@/state/types/menuSlice.types';
import { getOpenStatus } from '@/utils/hours';

import { ButtonContainer } from '../Discover/Discover.styles';

export const RestaurantDetails = ({
    restaurant,
    categories,
    isCustomer,
    isOwner,
    onAddToCart,
    message,
    setMessage,
    confirmSwitch,
    pendingItem,
    setPendingItem,
    warning,
    setWarning,
}: RestaurantDetailsProps) => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [itemFormOpen, setItemFormOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<MenuItem | null>(null);
    const [editDetails, setEditDetails] = useState(false);
    if (!restaurant) {
        return (
            <PageRoot>
                <EmptyState>Restaurant Not Found</EmptyState>
                <Button component={Link} to="/discover" variant="contained">
                    Back to Restaurants
                </Button>
            </PageRoot>
        );
    }
    const ownerId = restaurant.ownerId;
    const status = getOpenStatus(restaurant.hours);
    const openAddItem = () => {
        setEditingItem(null);
        setItemFormOpen(true);
    };
    const openEditItem = (item: MenuItem) => {
        setEditingItem(item);
        setItemFormOpen(true);
    };
    const onDeleteItem = () => {
        if (!deleteTarget) return;
        dispatch(deleteMenuItem(deleteTarget.id));
        setDeleteTarget(null);
        setMessage('Menu Item Deleted');
    };
    return (
        <PageRoot>
            <Banner>
                <BannerImage src={restaurant.image} alt={restaurant.name} />
                <BannerInfo>
                    <NameContainer>
                        <Typography variant="h3" component="h1">
                            {restaurant.name}
                        </Typography>
                        {isOwner && (
                            <Toolkit>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    size="medium"
                                    startIcon={<AddIcon />}
                                    onClick={() =>
                                        void navigate(
                                            `${DISCOVER_ROUTE}/${id}/${COUPONS_ROUTE}`,
                                        )
                                    }
                                >
                                    Coupons
                                </Button>
                                <IconButtonContainer
                                    onClick={() => setEditDetails(true)}
                                    aria-label="edit details"
                                >
                                    <EditIcon />
                                </IconButtonContainer>
                            </Toolkit>
                        )}
                    </NameContainer>
                    <Details>
                        <Typography variant="body1">
                            Cuisine: {restaurant.cuisine}
                        </Typography>
                        <Rating>
                            Rating:
                            <StarIcon />
                            {restaurant.rating}
                        </Rating>
                        <Address variant="body1">
                            Location:&nbsp;
                            {restaurant.address}
                        </Address>
                    </Details>
                    <BannerActions>
                        <Typography variant="body1">{status.label}</Typography>
                    </BannerActions>
                </BannerInfo>
            </Banner>
            {isOwner && (
                <MenuHeader>
                    <Typography variant="h3" component="h2">
                        Menu
                    </Typography>
                    <ButtonContainer>
                        <Button
                            variant="contained"
                            color="secondary"
                            startIcon={<AddIcon />}
                            onClick={openAddItem}
                        >
                            Add Menu Item
                        </Button>
                    </ButtonContainer>
                </MenuHeader>
            )}
            {categories.length === 0 ? (
                <EmptyState>No menu items yet</EmptyState>
            ) : (
                categories.map(([category, items]) => (
                    <Section key={category}>
                        <Typography
                            variant="subtitle1"
                            color="primary"
                            component="h3"
                            fontWeight="bold"
                        >
                            {category}
                        </Typography>
                        <ItemGrid>
                            {items.map((item) => (
                                <MenuItemCard
                                    key={item.id}
                                    item={item}
                                    onAddToCart={
                                        isCustomer ? onAddToCart : undefined
                                    }
                                    onEdit={isOwner ? openEditItem : undefined}
                                    onDelete={
                                        isOwner ? setDeleteTarget : undefined
                                    }
                                />
                            ))}
                        </ItemGrid>
                    </Section>
                ))
            )}
            {isOwner && (
                <>
                    <MenuItemFormDialog
                        open={itemFormOpen}
                        item={editingItem}
                        restaurantId={restaurant.id}
                        onClose={() => setItemFormOpen(false)}
                        onSaved={setMessage}
                    />
                    <ConfirmDialog
                        open={deleteTarget !== null}
                        title="Delete menu item?"
                        message={`"${deleteTarget?.name ?? ''}" will be removed from the menu.`}
                        confirmLabel="Delete"
                        onConfirm={onDeleteItem}
                        onCancel={() => setDeleteTarget(null)}
                    />
                    <RestaurantFormDialog
                        open={editDetails}
                        restaurant={restaurant}
                        ownerId={ownerId}
                        onClose={() => setEditDetails(false)}
                        onSaved={setMessage}
                    />
                </>
            )}
            <Snackbar
                open={message !== ''}
                autoHideDuration={3000}
                onClose={() => setMessage('')}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
            >
                <Alert severity="success" variant="filled">
                    {message}
                </Alert>
            </Snackbar>
            {isCustomer && (
                <ConfirmDialog
                    open={pendingItem !== null}
                    title="Start a new Cart"
                    message={
                        'Your cart has Items from another restaurant. Adding this item will clear it.'
                    }
                    onConfirm={confirmSwitch}
                    onCancel={() => setPendingItem(null)}
                />
            )}
            <Snackbar
                open={warning !== ''}
                autoHideDuration={3000}
                onClose={() => setWarning('')}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
            >
                <Alert severity="warning" variant="filled">
                    {warning}
                </Alert>
            </Snackbar>
        </PageRoot>
    );
};
