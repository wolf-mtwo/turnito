import React from 'react';

import { Flex } from 'components/grids/v5';
import { Client } from 'app/models/clients.model';

import { ClientListItem } from './ClientListItem';

import './ClientList.scss';

interface ClientListProps {
  items?: Client[];
  on_select: (item: Client) => void;
  on_edit: (item: Client) => void;
}

const ClientList = ({ items = [], on_select, on_edit }: ClientListProps) => {
  const render_item = (data: Client) => (
    <ClientListItem key={data._id} item={data} on_select={on_select} on_edit={on_edit} />
  );

  return (
    <Flex.Item>
      <div className="client-list">
        {items.map(render_item)}
      </div>
    </Flex.Item>
  );
};

export { ClientList };
