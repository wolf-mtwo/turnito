import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';

import { BUTTON_LABELS } from 'components/generics/v2';
import { ContentTitle, EmptyInfo } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { CardList } from 'components/lists/v2';
import { Search } from 'components/elements/v2';
import { InfiniteScroll } from 'components/scroll/v1';
import { WButton, WViewModeToggle } from 'components/forms/v3';
import { useCrudPagination } from 'generics/functions/crud/v1';
import { generate_code } from 'generics/functions/basics';
import { toast } from 'generics/services/v4';
import v2_services from 'app/api/sales/v2';
import { Area } from 'administrator/models/area.model';
import { Product } from 'app/models/products.model';
import { ProductStock } from 'app/models/product-stocks.model';
import { Grid } from './grid/Grid';
import { EasyCreate } from './EasyCreate';
import { CameraCreate } from './CameraCreate';

import { service, ITEMS_HEADER, ROUTE, EMPTY_LIST_MESSAGE } from '../constants';

interface GItemsProps {
  area: Area;
}

const GItems = ({ area }: GItemsProps) => {
  const navigate = useNavigate();
  const { view_mode } = useSelector((state: any) => state.grid);
  const extra_params = useMemo(() => ({ group_id: area.group_id }), [area.group_id]);
  const { items, loading, on_search, on_load_more } = useCrudPagination<Product>(service, 'name', extra_params);
  const [stocks, set_stocks] = useState<Record<string, ProductStock>>({});
  const sale_prices = useMemo(() => (
    Object.fromEntries(Object.entries(stocks).map(([product_id, stock]) => [product_id, stock.price_sale]))
  ), [stocks]);

  useEffect(() => {
    v2_services.product_stocks.find_v1({ area_id: area._id })
    .then(({ data }) => {
      set_stocks(Object.fromEntries(data.map((stock) => [stock.product_id, stock])));
    })
    .catch(toast.api_danger);
  }, [area._id]);

  const on_create = useCallback(() => {
    navigate('new');
  }, [navigate]);

  const on_select = useCallback((item: Product) => {
    navigate(`${ROUTE.LIST}/${item._id}`);
  }, [navigate]);

  const on_clone = useCallback((item: Product) => {
    const { _id, code, ...rest } = item;
    const stock = stocks[item._id];

    service.create({ ...rest, name: `${item.name} (copia)`, code: generate_code() })
    .then(({ data: product }) => {
      if (!stock) return product;

      const {
        _id: stock_id, product_id, area_id, ...stock_rest
      } = stock;

      return v2_services.product_stocks.create({
        ...stock_rest, product_id: product._id, area_id: area._id,
      })
      .then(() => product);
    })
    .then(() => {
      toast.success('Producto clonado correctamente');
      on_search('');
    })
    .catch(toast.api_danger);
  }, [on_search, stocks, area._id]);

  const convert = (item: Product) => ({
    image_id: item.image_id || null,
    name: item.name || 'Not found',
    description: item.description || 'Not found',
  });

  return (
    <Flex class_name="text-separator">
      asdasd
      <ContentTitle config={ITEMS_HEADER} />
      <Flex.Buttoms>
        <Search on_search={on_search} />
        <WViewModeToggle />
        <CameraCreate area={area} />
        <EasyCreate area={area} />
        <WButton on_click={on_create} label={BUTTON_LABELS.NEW} />
      </Flex.Buttoms>
      <Flex.Item>
        {(items.length === 0 && !loading) && <EmptyInfo description={EMPTY_LIST_MESSAGE} />}
        {(items.length > 0 && view_mode === 'list') && <Grid items={items} on_select={on_select} on_clone={on_clone} sale_prices={sale_prices} />}
        {(items.length > 0 && view_mode === 'grid') && <CardList items={items} convert={convert} on_select={on_select} />}
        <InfiniteScroll loading={loading} on_load_more={on_load_more} />
      </Flex.Item>
    </Flex>
  );
};

export { GItems };
