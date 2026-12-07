import React from 'react';
import classnames from 'classnames';
import { IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';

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
  on_edit?: (item: T) => void;
}

const LinearListItem = <T extends LinearItem>({ current, item, on_select, on_edit }: LinearListItemProps<T>) => {
  const class_names = {
    'list-item-select': current && current._id === item._id,
    'with-actions': !!on_edit,
  };

  const on_click = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    on_select(item);
  };

  const on_edit_click = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    on_edit?.(item);
  };

  const render_content = () => (
    <>
      <h2>
        {item.name}
      </h2>
      <p>
        {item.description}
      </p>
    </>
  );

  return (
    <div
      className={classnames('list-item', 'linear-list-item', class_names)}
      onClick={on_click}
    >
      {!on_edit && render_content()}
      {on_edit && (
        <>
          <div className="content">
            {render_content()}
          </div>
          <div className="actions">
            <IconButton size="small" aria-label="Editar" onClick={on_edit_click}>
              <EditIcon />
            </IconButton>
          </div>
        </>
      )}
    </div>
  );
};

export { LinearListItem };
