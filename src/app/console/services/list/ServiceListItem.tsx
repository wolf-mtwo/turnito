import React from 'react';
import { Chip, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';

import { Service } from 'app/models/services.model';
import { Specialty } from 'app/models/specialties.model';

import { CURRENCY } from '../constants';

import './ServiceListItem.scss';

interface ServiceListItemProps {
  item: Service;
  specialty?: Specialty;
  on_select: (item: Service) => void;
  on_edit: (item: Service) => void;
}

const STATUS_CHIP = {
  enabled: { label: 'Habilitado', color: 'success' as const },
  disabled: { label: 'Deshabilitado', color: 'default' as const },
};

const PRICE_FORMAT = new Intl.NumberFormat('es-BO', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

const format_price = (price: number) => `${CURRENCY} ${PRICE_FORMAT.format(price || 0)}`;

const ServiceListItem = ({ item, specialty, on_select, on_edit }: ServiceListItemProps) => {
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
    <div className="list-item service-list-item" onClick={on_click}>
      <span className="name">{item.name}</span>
      <span className="specialty">
        {specialty ? <Chip size="small" label={specialty.name} /> : '—'}
      </span>
      <span className="duration">{`${item.duration} min`}</span>
      <span className="price">{format_price(item.price)}</span>
      <span className="status">
        <Chip size="small" label={status_chip.label} color={status_chip.color} />
      </span>
      <span className="actions">
        <IconButton size="small" aria-label="Editar" onClick={on_edit_click}>
          <EditIcon />
        </IconButton>
      </span>
    </div>
  );
};

export { ServiceListItem };
