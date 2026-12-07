import React, { useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router';

import { BUTTON_LABELS } from 'components/generics/v2';
import { Flex } from 'components/grids/v5';
import { LinearList } from 'components/lists/v2';
import { Search } from 'components/elements/v2';
import { EmptyInfo, PageHeader } from 'components/titles/v3';
import { WButton } from 'components/forms/v3';
import { InfiniteScroll } from 'components/scroll/v1';
import { useCrudPagination } from 'generics/functions/crud/v1';
import { Area } from 'administrator/models/area.model';
import { Client } from 'app/models/clients.model';

import { service, ITEMS_HEADER, ROUTE, EMPTY_LIST_MESSAGE } from '../constants';

interface GItemsProps {
  area: Area;
}

const GItems = ({ area }: GItemsProps) => {
  const navigate = useNavigate();
  const extra_params = useMemo(() => ({ area_id: area._id }), [area._id]);
  const { items, loading, on_search, on_load_more } = useCrudPagination<Client>(service, 'search', extra_params);

  const on_create = useCallback(() => {
    navigate(ROUTE.NEW);
  }, [navigate]);

  const on_select = useCallback((item: Client) => {
    navigate(`${ROUTE.LIST}/${item._id}`);
  }, [navigate]);

  return (
    <Flex class_name="text-separator">
      <PageHeader config={ITEMS_HEADER}>
        <WButton variant="contained" on_click={on_create} label={BUTTON_LABELS.NEW} />
      </PageHeader>
      <Flex.Buttoms>
        <Search on_search={on_search} />
      </Flex.Buttoms>
      <Flex.Item>
        {(items.length === 0 && !loading) && <EmptyInfo description={EMPTY_LIST_MESSAGE} />}
        {(items.length > 0) && <LinearList items={items} on_select={on_select} />}
        <InfiniteScroll loading={loading} on_load_more={on_load_more} />
      </Flex.Item>
    </Flex>
  );
};

export { GItems };
