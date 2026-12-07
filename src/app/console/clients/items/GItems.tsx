import React, { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import { Flex } from 'components/grids/v5';
import { LinearList } from 'components/lists/v2';
import { Search } from 'components/elements/v2';
import { EmptyInfo, PageHeader } from 'components/titles/v3';
import { WButton } from 'components/forms/v3';
import { InfiniteScroll } from 'components/scroll/v1';
import { useCrudPagination } from 'generics/functions/crud/v1';
import { Area } from 'administrator/models/area.model';
import { Client } from 'app/models/clients.model';

import { service, ITEMS_HEADER, ROUTE, EMPTY_LIST_MESSAGE, NEW_BUTTON_LABEL } from '../constants';
import { NewClientDialog } from './NewClientDialog';

interface GItemsProps {
  area: Area;
}

const GItems = ({ area }: GItemsProps) => {
  const navigate = useNavigate();
  const extra_params = useMemo(() => ({ area_id: area._id }), [area._id]);
  const { items, loading, on_search, on_load_more, on_refresh } = useCrudPagination<Client>(service, 'search', extra_params);
  const [is_dialog_open, set_is_dialog_open] = useState(false);

  const on_create = useCallback(() => {
    set_is_dialog_open(true);
  }, []);

  const on_dialog_close = useCallback(() => {
    set_is_dialog_open(false);
  }, []);

  const on_client_created = useCallback(() => {
    set_is_dialog_open(false);
    on_refresh();
  }, [on_refresh]);

  const on_select = useCallback((item: Client) => {
    navigate(`${ROUTE.LIST}/${item._id}`);
  }, [navigate]);

  return (
    <Flex class_name="text-separator">
      <PageHeader config={ITEMS_HEADER}>
        <WButton variant="contained" on_click={on_create} label={NEW_BUTTON_LABEL} />
      </PageHeader>
      <Flex.Buttoms>
        <Search on_search={on_search} />
      </Flex.Buttoms>
      <Flex.Item>
        {(items.length === 0 && !loading) && <EmptyInfo description={EMPTY_LIST_MESSAGE} />}
        {(items.length > 0) && <LinearList items={items} on_select={on_select} />}
        <InfiniteScroll loading={loading} on_load_more={on_load_more} />
      </Flex.Item>
      <NewClientDialog open={is_dialog_open} area={area} on_close={on_dialog_close} on_created={on_client_created} />
    </Flex>
  );
};

export { GItems };
