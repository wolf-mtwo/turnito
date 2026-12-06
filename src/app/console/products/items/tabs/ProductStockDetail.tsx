import React from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

import { Flex } from 'components/grids/v5';
import { WNumberField, WTextField } from 'components/forms/v3';
import { ProductStock } from 'app/models/product-stocks.model';

interface ProductStockDetailProps {
  stock_item: Partial<ProductStock>;
  on_number_change: (event: any) => void;
  on_string_change: (event: any) => void;
  on_checkbox_change: (event: any) => void;
}

const ProductStockDetail = ({ stock_item, on_number_change, on_string_change, on_checkbox_change }: ProductStockDetailProps) => (
  <Flex.Content>
    <WTextField name="location" label="Ubicación" value={stock_item.location} onChange={on_string_change} />
    <WNumberField name="price_buy" label="Precio compra" value={stock_item.price_buy} onChange={on_number_change} />
    <WNumberField name="price_sale" label="Precio venta" value={stock_item.price_sale} onChange={on_number_change} />
    <WNumberField name="amount" label="Cantidad Total" value={stock_item.amount} onChange={on_number_change} />
    <WNumberField name="min" label="Cantidad Minima" value={stock_item.min} onChange={on_number_change} />
    <WNumberField name="max" label="Cantidad Maxima" value={stock_item.max} onChange={on_number_change} />
    <FormControlLabel
      control={<Checkbox name="is_enabled" checked={!!stock_item.is_enabled} onChange={on_checkbox_change} />}
      label="Habilitado"
    />
  </Flex.Content>
);

export { ProductStockDetail };
