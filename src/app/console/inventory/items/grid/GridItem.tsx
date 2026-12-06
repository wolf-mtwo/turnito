import React, { useEffect, useState } from 'react';
import moment from 'moment';
import DeleteIcon from '@mui/icons-material/Delete';
import { Chip, IconButton } from '@mui/material';

import { Flex } from 'components/grids/v5';
import { WNumberField } from 'components/forms/v3';
import { ProductStockRow } from 'app/models/product-stocks.model';

interface GridItemProps {
  index: number;
  item: ProductStockRow;
  on_select: (item: ProductStockRow) => void;
  on_remove: (item: ProductStockRow) => void;
  on_price_change: (item: ProductStockRow, field: 'price_buy' | 'price_sale', value: number) => void;
  on_amount_change: (item: ProductStockRow, value: number) => void;
}

const GridItem = ({
  index, item, on_select, on_remove, on_price_change, on_amount_change,
}: GridItemProps) => {
  const [price_buy, set_price_buy] = useState(item.product_stock.price_buy);
  const [price_sale, set_price_sale] = useState(item.product_stock.price_sale);
  const [amount, set_amount] = useState(item.product_stock.amount);

  useEffect(() => {
    set_price_buy(item.product_stock.price_buy);
    set_price_sale(item.product_stock.price_sale);
    set_amount(item.product_stock.amount);
  }, [item.product_stock.price_buy, item.product_stock.price_sale, item.product_stock.amount]);

  const on_click = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    on_select(item);
  };

  const on_remove_click = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    on_remove(item);
  };

  const on_field_click = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
  };

  const on_price_buy_blur = () => {
    if (price_buy !== item.product_stock.price_buy) on_price_change(item, 'price_buy', price_buy);
  };

  const on_price_sale_blur = () => {
    if (price_sale !== item.product_stock.price_sale) on_price_change(item, 'price_sale', price_sale);
  };

  const on_amount_blur = () => {
    if (amount !== item.product_stock.amount) on_amount_change(item, amount);
  };

  return (
    <div className="report-list-item" onClick={on_click}>
      <Flex direction={Flex.H} class_name="list-gap">
        <Flex.Item flex={1}>
          {index}
        </Flex.Item>
        <Flex.Item flex={2}>
          {item.product?.code}
        </Flex.Item>
        <Flex.Item flex={6}>
          {item.product?.name}
        </Flex.Item>
        <Flex.Item flex={3}>
          {item.product_stock.location}
        </Flex.Item>
        <Flex.Item flex={3}>
          <div onClick={on_field_click}>
            <WNumberField
              name="price_buy"
              value={price_buy}
              size="small"
              onChange={(event) => set_price_buy(Number(event.target.value))}
              onBlur={on_price_buy_blur}
            />
          </div>
        </Flex.Item>
        <Flex.Item flex={3}>
          <div onClick={on_field_click}>
            <WNumberField
              name="price_sale"
              value={price_sale}
              size="small"
              onChange={(event) => set_price_sale(Number(event.target.value))}
              onBlur={on_price_sale_blur}
            />
          </div>
        </Flex.Item>
        <Flex.Item flex={3}>
          <div onClick={on_field_click}>
            <WNumberField
              name="amount"
              value={amount}
              size="small"
              onChange={(event) => set_amount(Number(event.target.value))}
              onBlur={on_amount_blur}
            />
          </div>
        </Flex.Item>
        <Flex.Item flex={2}>
          {item.product_stock.min}
        </Flex.Item>
        <Flex.Item flex={2}>
          {item.product_stock.max}
        </Flex.Item>
        <Flex.Item flex={2}>
          <Chip
            size="small"
            label={item.product_stock.is_enabled ? 'Habilitado' : 'Deshabilitado'}
            color={item.product_stock.is_enabled ? 'success' : 'default'}
          />
        </Flex.Item>
        <Flex.Item flex={3}>
          {item.product_stock.updated ? moment(item.product_stock.updated).format('MM/DD/YYYY LT') : '—'}
        </Flex.Item>
        <Flex.Item flex={1}>
          {!item.product && (
            <IconButton size="small" onClick={on_remove_click}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          )}
        </Flex.Item>
      </Flex>
    </div>
  );
};

export { GridItem };
