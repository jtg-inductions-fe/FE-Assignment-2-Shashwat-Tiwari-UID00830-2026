/**
 * This file contains the rendering logic and UI for the restaurant details page
 */

import { useState } from 'react';

import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import AddIcon from '@mui/icons-material/Add';
import StarIcon from '@mui/icons-material/Star';
import { Alert, Button, Snackbar, Typography } from '@mui/material';

import { ConfirmDialog } from '@/components/ConfirmDialog/ConfirmDialog.component';
import { EmptyState } from '@/components/EmptyState/EmptyState.component';
import { MenuItemCard } from '@/components/MenuItemCard/MenuItemCard.component';
import { MenuItemFormDialog } from '@/components/MenuItemFormDialog/MenuItemFormDialog.component';
import {
    Address,
    BackButtonText,
    Banner,
    BannerActions,
    BannerImage,
    BannerInfo,
    CategoryTitle,
    Details,
    EditIconContainer,
    ItemGrid,
    MenuHeader,
    NameContainer,
    PageRoot,
    Rating,
    Section,
} from '@/components/RestaurantDetails/RestaurantDetails.styles';
import { RestaurantDetailsProps } from '@/components/RestaurantDetails/RestaurantDetails.types';
import { deleteMenuItem } from '@/state/slices/menuSlice';
import { MenuItem } from '@/state/types/menuSlice.types';
import { getOpenStatus } from '@/utils/hours';

import { RestaurantFormDialog } from '../RestaurantFormDialog';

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
    const dispatch = useDispatch();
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
                        <Typography variant="h3">{restaurant.name}</Typography>
                        {isOwner && (
                            <Button
                                variant="contained"
                                onClick={() => setEditDetails(true)}
                            >
                                <EditIconContainer />
                                <BackButtonText>
                                    Edit Restaurants Details
                                </BackButtonText>
                            </Button>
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
                    <Typography variant="h3">Menu</Typography>
                    <Button
                        variant="contained"
                        color="secondary"
                        startIcon={<AddIcon />}
                        onClick={openAddItem}
                    >
                        Add Menu Item
                    </Button>
                </MenuHeader>
            )}
            {categories.length === 0 ? (
                <EmptyState>No menu items yet</EmptyState>
            ) : (
                categories.map(([category, items]) => (
                    <Section key={category}>
                        <CategoryTitle variant="subtitle1">
                            {category}
                        </CategoryTitle>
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
            >
                <Alert severity="warning" variant="filled">
                    {warning}
                </Alert>
            </Snackbar>
        </PageRoot>
    );
};
