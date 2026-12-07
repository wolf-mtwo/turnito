import React from 'react';
import { Chip, IconButton } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import EditIcon from '@mui/icons-material/Edit';

import { Client } from 'app/models/clients.model';

import './ClientListItem.scss';

interface ClientListItemProps {
  item: Client;
  on_select: (item: Client) => void;
  on_edit: (item: Client) => void;
}

const STATUS_CHIP = {
  enabled: { label: 'Habilitado', color: 'success' as const },
  disabled: { label: 'Deshabilitado', color: 'default' as const },
};

const build_description = (item: Client) => (
  [item.phone, item.email].filter(Boolean).join(' · ')
);

const ClientListItem = ({ item, on_select, on_edit }: ClientListItemProps) => {
  const status_chip = STATUS_CHIP[item.status || 'enabled'];

  const on_click = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    on_select(item);
  };

  const on_edit_click = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    on_edit(item);
  };

  return (
    <div className="list-item client-list-item" onClick={on_click}>
      <div className="info">
        <h2>
          {item.name}
        </h2>
        <p>
          {build_description(item)}
        </p>
      </div>
      <span className="featured" title={item.featured ? 'Destacado' : 'No destacado'}>
        {item.featured ? <StarIcon /> : <StarBorderIcon />}
      </span>
      <Chip size="small" label={status_chip.label} color={status_chip.color} />
      <div className="actions">
        <IconButton size="small" aria-label="Editar" onClick={on_edit_click}>
          <EditIcon />
        </IconButton>
      </div>
    </div>
  );
};

export { ClientListItem, STATUS_CHIP };
