import React from 'react';
import classnames from 'classnames';

import './LinearListItem.scss';

export interface LinearItem {
  _id: string;
  name?: string;
  description?: string;
}

interface LinearListItemProps<T extends LinearItem> {
  current?: T | null;
  item: T;
  on_select: (item: T) => void;
}

const LinearListItem = <T extends LinearItem>({ current, item, on_select }: LinearListItemProps<T>) => {
  const class_names = { 'list-item-select': current && current._id === item._id };

  const on_click = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    on_select(item);
  };

  return (
    <div
      className={classnames('list-item', 'linear-list-item', class_names)}
      onClick={on_click}
    >
      <h2>
        {item.name}
      </h2>
      <p>
        {item.description}
      </p>
    </div>
  );
};

export { LinearListItem };
