import React from 'react';

import { Flex } from 'components/grids/v5';
import { LinearItem, LinearListItem } from './LinearListItem';

import './LinearList.scss';

interface LinearListProps<T extends LinearItem> {
  item?: T | null;
  items?: T[];
  loading?: boolean;
  on_select: (item: T) => void;
  on_edit?: (item: T) => void;
}

const LinearList = <T extends LinearItem>({ item, items = [], on_select, on_edit }: LinearListProps<T>) => {
  const render_item = (data: T) => (
    <LinearListItem key={data._id} current={item} item={data} on_select={on_select} on_edit={on_edit} />
  );

  return (
    <Flex.Item>
      <div className="linear-list">
        {items.map(render_item)}
      </div>
    </Flex.Item>
  );
};

export { LinearList };
