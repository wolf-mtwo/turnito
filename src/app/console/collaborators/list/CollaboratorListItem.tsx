import React from 'react';
import { Chip, IconButton } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import EditIcon from '@mui/icons-material/Edit';

import { Collaborator } from 'app/models/collaborators.model';

import './CollaboratorListItem.scss';

interface CollaboratorListItemProps {
  item: Collaborator;
  on_select: (item: Collaborator) => void;
  on_edit: (item: Collaborator) => void;
}

const STATUS_CHIP = {
  enabled: { label: 'Habilitado', color: 'success' as const },
  disabled: { label: 'Deshabilitado', color: 'default' as const },
};

const build_description = (item: Collaborator) => (
  [item.phone, item.email].filter(Boolean).join(' · ')
);

const CollaboratorListItem = ({ item, on_select, on_edit }: CollaboratorListItemProps) => {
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
    <div className="list-item collaborator-list-item" onClick={on_click}>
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

export { CollaboratorListItem };
