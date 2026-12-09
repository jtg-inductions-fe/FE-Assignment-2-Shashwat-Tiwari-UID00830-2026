/**
 * This file contains the rendering logic and UI for the Discover page.
 */
import { useMemo, useState } from 'react';

import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import {
    Alert,
    Button,
    Snackbar,
    ToggleButtonGroup,
    Typography,
} from '@mui/material';
import InputAdornment from '@mui/material/InputAdornment';

import { ConfirmDialog } from '@/components';
import { EmptyState } from '@/components';
import { RestaurantCard } from '@/components';
import { RestaurantFormDialog } from '@/components';
import {
    CardGrid,
    PageHeader,
    PageRoot,
    Searchbar,
    SearchField,
    StyledToggleButton,
} from '@/components/Discover/Discover.styles';
import {
    DiscoverProps,
    FoodFilter,
} from '@/components/Discover/Discover.types';
import { useDebounce } from '@/hooks/useDebounce';
import { Restaurant } from '@/state/types/restaurantSlice.types';

export const Discover = ({
    setError,
    error,
    user,
    restaurants,
    onDeleteRestaurant,
}: DiscoverProps) => {
    const isOwner = user?.role === 'Owner';
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<FoodFilter>('all');
    const [formOpen, setFormOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [editing, setEditing] = useState<Restaurant | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<Restaurant | null>(null);
    const debouncedSearch = useDebounce(search);
    const term = debouncedSearch.trim().toLowerCase();

    const results = useMemo(
        () =>
            restaurants.filter((restaurant) => {
                if (isOwner && restaurant.ownerId !== user?.id) return false;
                if (filter === 'veg' && restaurant.type !== 'veg') return false;
                if (filter === 'non-veg' && restaurant.type !== 'non-veg')
                    return false;
                return restaurant.name.toLowerCase().includes(term);
            }),
        [restaurants, isOwner, user?.id, filter, term],
    );

    const openAdd = () => {
        setEditing(null);
        setFormOpen(true);
    };
    const openEdit = (restaurant: Restaurant) => {
        setEditing(restaurant);
        setFormOpen(true);
    };
    const onDelete = () => {
        if (deleteTarget === null) return;
        onDeleteRestaurant(deleteTarget.id);
        setDeleteTarget(null);
        setMessage('Restaurant Deleted');
    };

    return (
        <PageRoot>
            <PageHeader>
                <Typography variant="h3" component="h1" color="primary">
                    {isOwner ? 'Your restaurants' : 'Restaurants'}
                </Typography>
                {isOwner && (
                    <Button
                        variant="contained"
                        color="secondary"
                        startIcon={<AddIcon />}
                        onClick={openAdd}
                    >
                        Add New Restaurant
                    </Button>
                )}
            </PageHeader>
            <Searchbar>
                <SearchField
                    label="Search for Restaurants"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        },
                    }}
                />
                <ToggleButtonGroup
                    exclusive
                    value={filter}
                    onChange={(_, value: FoodFilter | null) =>
                        value && setFilter(value)
                    }
                    aria-label="Food type"
                >
                    <StyledToggleButton value="all">All</StyledToggleButton>
                    <StyledToggleButton value="veg">Veg</StyledToggleButton>
                    <StyledToggleButton value="non-veg">
                        Non-Veg
                    </StyledToggleButton>
                </ToggleButtonGroup>
            </Searchbar>
            {results.length === 0 ? (
                <EmptyState>No restaurant found</EmptyState>
            ) : (
                <CardGrid>
                    {results.map((restaurant) => (
                        <RestaurantCard
                            key={restaurant.id}
                            restaurant={restaurant}
                            onEdit={isOwner ? openEdit : undefined}
                            onDelete={isOwner ? setDeleteTarget : undefined}
                        />
                    ))}
                </CardGrid>
            )}
            {isOwner && user && (
                <RestaurantFormDialog
                    open={formOpen}
                    restaurant={editing}
                    ownerId={user.id}
                    onClose={() => setFormOpen(false)}
                    onSaved={setMessage}
                />
            )}
            <ConfirmDialog
                open={deleteTarget !== null}
                title="Delete Restaurant?"
                message={`${deleteTarget?.name} will be removed permanently.`}
                confirmLabel="delete"
                onConfirm={onDelete}
                onCancel={() => setDeleteTarget(null)}
            />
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
            <Snackbar
                open={error !== ''}
                autoHideDuration={3000}
                onClose={() => setError('')}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
            >
                <Alert severity="error" variant="filled">
                    {error}
                </Alert>
            </Snackbar>
        </PageRoot>
    );
};
