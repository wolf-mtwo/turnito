import React, { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';

import { Flex } from 'components/grids/v5';
import { LinearList } from 'components/lists/v2';
import { Search } from 'components/elements/v2';
import { EmptyInfo, PageHeader } from 'components/titles/v3';
import { Area } from 'administrator/models/area.model';
import { Client } from 'app/models/clients.model';

import { ITEMS_HEADER, ROUTE, EMPTY_LIST_MESSAGE } from '../constants';
import { NewClientDialog } from './NewClientDialog';

interface GItemsProps {
  area: Area;
}

interface ClientsState {
  s_clients: Client[];
}

const select_clients = (state: ClientsState) => state.s_clients;

const match_search = (client: Client, search: string) => (
  [client.name, client.phone, client.email]
  .some((value) => value?.toLowerCase().includes(search))
);

const GItems = ({ area }: GItemsProps) => {
  const navigate = useNavigate();
  const clients = useSelector(select_clients);
  const [search, set_search] = useState('');

  const items = useMemo(() => {
    const term = search.trim().toLowerCase();
    return clients
    .filter((client) => client.area_id === area._id)
    .filter((client) => !term || match_search(client, term));
  }, [clients, area._id, search]);

  const on_select = useCallback((item: Client) => {
    navigate(`${ROUTE.LIST}/${item._id}`);
  }, [navigate]);

  return (
    <Flex class_name="text-separator">
      <PageHeader config={ITEMS_HEADER}>
        <NewClientDialog area={area} />
      </PageHeader>
      <Flex.Buttoms>
        <Search on_search={set_search} />
      </Flex.Buttoms>
      <Flex.Item>
        {(items.length === 0) && <EmptyInfo description={EMPTY_LIST_MESSAGE} />}
        {(items.length > 0) && <LinearList items={items} on_select={on_select} />}
      </Flex.Item>
    </Flex>
  );
};

export { GItems };
