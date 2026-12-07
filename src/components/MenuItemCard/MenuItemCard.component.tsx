/**
 * This file contains the Menu Item Card component
 */
import { useDispatch, useSelector } from 'react-redux';

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Button, IconButton, Typography } from '@mui/material';

import {
    CardBody,
    CardBox,
    CardImage,
    Description,
    FoodTypeLabel,
    Footer,
    Name,
    OutOfStock,
} from '@/components/MenuItemCard/MenuItemCard.styles';
import { OwnerActions } from '@/components/MenuItemCard/MenuItemCard.styles';
import { MenuItemCardProps } from '@/components/MenuItemCard/MenuItemCard.types';
import { QuantitySelector } from '@/components/QuantitySelector/QuantitySelector.component';
import { changeQuantity } from '@/state/slices/cartSlice';
import { RootState } from '@/state/store';
import { formatPrice } from '@/utils/format';
export const MenuItemCard = ({
    item,
    onAddToCart,
    onEdit,
    onDelete,
}: MenuItemCardProps) => {
    const cartItem = useSelector((state: RootState) =>
        state.cart.items.find((cartitem) => cartitem.itemId === item.id),
    );
    const dispatch = useDispatch();
    return (
        <CardBox>
            <CardImage src={item.image} alt={item.name} />
            <CardBody>
                <Name>{item.name}</Name>
                <FoodTypeLabel isVeg={item.type === 'veg'}>
                    {item.type === 'veg' ? 'Veg' : 'Non-veg'}
                </FoodTypeLabel>
                <Description variant="body1">{item.description}</Description>
                <Footer>
                    <Name>{formatPrice(item.price)}</Name>

                    {onAddToCart &&
                        (item.stock === 0 ? (
                            <OutOfStock variant="body1">
                                Out of Stock
                            </OutOfStock>
                        ) : cartItem ? (
                            <QuantitySelector
                                quantity={cartItem.quantity}
                                itemName={item.name}
                                stock={item.stock}
                                onChangeQuantity={(change) =>
                                    dispatch(
                                        changeQuantity({
                                            itemId: item.id,
                                            change,
                                        }),
                                    )
                                }
                            />
                        ) : (
                            <Button
                                variant="contained"
                                color="secondary"
                                size="small"
                                onClick={() => onAddToCart(item)}
                            >
                                Add To Cart
                            </Button>
                        ))}
                </Footer>
            </CardBody>
            {(onEdit || onDelete) && (
                <OwnerActions>
                    <Typography variant="body1">Stock: {item.stock}</Typography>
                    <div>
                        {onEdit && (
                            <IconButton
                                aria-label="Edit item"
                                onClick={() => onEdit(item)}
                            >
                                <EditIcon />
                            </IconButton>
                        )}
                        {onDelete && (
                            <IconButton
                                aria-label="Delete item"
                                onClick={() => onDelete(item)}
                            >
                                <DeleteIcon />
                            </IconButton>
                        )}
                    </div>
                </OwnerActions>
            )}
        </CardBox>
    );
};
