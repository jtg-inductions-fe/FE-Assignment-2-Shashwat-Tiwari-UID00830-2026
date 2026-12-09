import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { IconButton } from '@mui/material';

import {
    Qty,
    QtyControl,
} from '@/components/QuantitySelector/QuantitySelector.styles';
import { QuantitySelectorProps } from '@/components/QuantitySelector/QuantitySelector.types';

export const QuantitySelector = ({
    isPlacing,
    quantity,
    itemName,
    stock,
    onChangeQuantity,
}: QuantitySelectorProps) => (
    <QtyControl>
        <IconButton
            size="small"
            aria-label={`Decrease Quantity of ${itemName}`}
            onClick={() => onChangeQuantity(-1)}
            disabled={isPlacing}
        >
            <RemoveIcon fontSize="small" />
        </IconButton>

        <Qty>{quantity}</Qty>

        <IconButton
            size="small"
            aria-label={`Increase Quantity of ${itemName}`}
            disabled={quantity >= stock || isPlacing}
            onClick={() => onChangeQuantity(1)}
        >
            <AddIcon fontSize="small" />
        </IconButton>
    </QtyControl>
);
