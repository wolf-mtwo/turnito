import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';

import { ContentTitle, EmptyInfo } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { Search } from 'components/elements/v2';
import { toast } from 'generics/services/v4';
import { ProductStockRow, ProductStockWithProduct } from 'app/models/product-stocks.model';
import { Grid } from './grid/Grid';

import { service, ITEMS_HEADER, ROUTE, EMPTY_LIST_MESSAGE } from '../constants';

const GItems = () => {
  const navigate = useNavigate();
  const { area } = useSelector((state: any) => state.apps);
  const [items, set_items] = useState<ProductStockWithProduct[]>([]);
  const [search, set_search] = useState('');

  const on_select = useCallback((item: ProductStockRow) => {
    navigate(`${ROUTE.LIST}/${item.product_stock._id}`);
  }, [navigate]);

  const on_remove = useCallback((item: ProductStockRow) => {
    service.remove(item.product_stock._id)
    .then(() => {
      set_items((current) => current.filter((current_item) => current_item.product_stock._id !== item.product_stock._id));
    })
    .catch(toast.api_danger);
  }, []);

  const set_stock_field = useCallback((_id: string, changes: Partial<ProductStockWithProduct['product_stock']>) => {
    set_items((current) => current.map((current_item) => (
      current_item.product_stock._id === _id
        ? { ...current_item, product_stock: { ...current_item.product_stock, ...changes } }
        : current_item
    )));
  }, []);

  const on_price_change = useCallback((item: ProductStockRow, field: 'price_buy' | 'price_sale', value: number) => {
    const _id = item.product_stock._id;
    const previous = item.product_stock[field];

    if (value === previous) return;

    set_stock_field(_id, { [field]: value });

    service.update(_id, { [field]: value })
    .catch((error) => {
      set_stock_field(_id, { [field]: previous });
      toast.api_danger(error);
    });
  }, [set_stock_field]);

  const on_amount_change = useCallback((item: ProductStockRow, value: number) => {
    const _id = item.product_stock._id;
    const previous = item.product_stock.amount;
    const delta = value - previous;

    if (delta === 0) return;

    set_stock_field(_id, { amount: value });

    service.increase(_id, {
      amount: Math.abs(delta),
      operation_type: delta > 0 ? 'in' : 'out',
      price_buy: item.product_stock.price_buy,
      price_sale: item.product_stock.price_sale,
      description: 'Ajuste de inventario',
    })
    .catch((error) => {
      set_stock_field(_id, { amount: previous });
      toast.api_danger(error);
    });
  }, [set_stock_field]);

  const rows = useMemo<ProductStockRow[]>(() => items
    .filter((item) => (item.product?.name || '').toLowerCase().includes(search.toLowerCase()))
    .map((item, index) => ({ ...item, _id: String(index) })), [items, search]);

  useEffect(() => {
    if (!area) return;

    service.find({ area_id: area._id })
    .then(({ data }) => {
      set_items(data);
    })
    .catch(toast.api_danger);
  }, [area]);

  return (
    <Flex class_name="text-separator">
      <ContentTitle config={ITEMS_HEADER} />
      <Flex.Buttoms>
        <Search on_search={set_search} />
      </Flex.Buttoms>
      <Flex.Item>
        {(rows.length === 0) && <EmptyInfo description={EMPTY_LIST_MESSAGE} />}
        {(rows.length > 0) && (
          <Grid
            items={rows}
            on_select={on_select}
            on_remove={on_remove}
            on_price_change={on_price_change}
            on_amount_change={on_amount_change}
          />
        )}
      </Flex.Item>
    </Flex>
  );
};

export { GItems };
