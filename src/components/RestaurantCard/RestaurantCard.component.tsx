/**
 * This file contains the restaurant card shown on the discover page.
 */

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import StarIcon from '@mui/icons-material/Star';
import { IconButton, Typography } from '@mui/material';

import {
    CardBody,
    CardBox,
    CardFooter,
    CardImage,
    CardLink,
    Desc,
    FoodTypeLabel,
    Name,
    OwnerActions,
} from '@/components/RestaurantCard/RestaurantCard.styles';
import { RestaurantCardProps } from '@/components/RestaurantCard/RestaurantCard.types';
import { DISCOVER_ROUTE } from '@/constant';
import { FOOD_TYPE } from '@/constant/TypeConstants';
import { isOpen } from '@/utils/hours';

export const RestaurantCard = ({
    restaurant,
    onEdit,
    onDelete,
}: RestaurantCardProps) => {
    const Open = isOpen(restaurant.hours);
    return (
        <CardBox>
            <CardLink to={`${DISCOVER_ROUTE}/${restaurant.id}`}>
                <CardImage src={restaurant.image} alt={restaurant.name} />
                <CardBody>
                    <Name variant="body1">{restaurant.name}</Name>
                    <Desc variant="body1">
                        {restaurant.cuisine}
                        <StarIcon />
                        {restaurant.rating}
                    </Desc>
                    <Desc>{restaurant.address}</Desc>
                    <CardFooter>
                        <FoodTypeLabel isVeg={restaurant.type === 'veg'}>
                            {FOOD_TYPE[restaurant.type]}
                        </FoodTypeLabel>
                        {Open ? (
                            <Typography variant="body1" color="success.main">
                                Open
                            </Typography>
                        ) : (
                            <Typography variant="body1" color="error.main">
                                Closed
                            </Typography>
                        )}
                    </CardFooter>
                </CardBody>
            </CardLink>
            {(onEdit || onDelete) && (
                <OwnerActions>
                    {onEdit && (
                        <IconButton
                            onClick={() => onEdit(restaurant)}
                            aria-label="Edit restaurant"
                        >
                            <EditIcon color="warning" />
                        </IconButton>
                    )}
                    {onDelete && (
                        <IconButton
                            onClick={() => onDelete(restaurant)}
                            aria-label="Delete restaurant"
                        >
                            <DeleteIcon color="error" />
                        </IconButton>
                    )}
                </OwnerActions>
            )}
        </CardBox>
    );
};
