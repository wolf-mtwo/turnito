import React, { useCallback, useMemo } from 'react';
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
import { Area } from 'administrator/models/area.model';
import { SalesPoint } from 'app/models/sales-points.model';
import { Grid } from './grid/Grid';

import { service, ITEMS_HEADER, ROUTE, EMPTY_LIST_MESSAGE } from '../constants';

interface GItemsProps {
  area: Area;
}

const GItems = ({ area }: GItemsProps) => {
  const navigate = useNavigate();
  const { view_mode } = useSelector((state: any) => state.grid);
  const extra_params = useMemo(() => ({ area_id: area._id }), [area._id]);
  const { items, loading, on_search, on_load_more } = useCrudPagination<SalesPoint>(service, 'name', extra_params);

  const on_create = useCallback(() => {
    navigate('new');
  }, [navigate]);

  const on_select = useCallback((item: SalesPoint) => {
    navigate(`${ROUTE.LIST}/${item._id}`);
  }, [navigate]);

  const convert = (item: SalesPoint) => ({
    image_id: item.image_id || null,
    name: item.name || 'Not found',
    description: item.description || 'Not found',
  });

  return (
    <Flex class_name="text-separator">
      <ContentTitle config={ITEMS_HEADER} />
      <Flex.Buttoms>
        <Search on_search={on_search} />
        <WViewModeToggle />
        <WButton on_click={on_create} label={BUTTON_LABELS.NEW} />
      </Flex.Buttoms>
      <Flex.Item>
        {(items.length === 0 && !loading) && <EmptyInfo description={EMPTY_LIST_MESSAGE} />}
        {(items.length > 0 && view_mode === 'list') && <Grid items={items} on_select={on_select} />}
        {(items.length > 0 && view_mode === 'grid') && <CardList items={items} convert={convert} on_select={on_select} />}
        <InfiniteScroll loading={loading} on_load_more={on_load_more} />
      </Flex.Item>
    </Flex>
  );
};

export { GItems };
