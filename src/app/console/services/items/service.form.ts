import React from 'react';

import { Service, ServiceStatus } from 'app/models/services.model';

const INITIAL_FORM = {
  status: 'enabled' as ServiceStatus,
};

const is_valid_service = (item: Partial<Service>) => (
  !!item.name?.trim()
  && !!item.specialty_id
  && Number.isFinite(item.duration) && (item.duration as number) > 0
  && Number.isFinite(item.price) && (item.price as number) >= 0
);

const build_service_fields = (item: Partial<Service>) => ({
  name: (item.name || '').trim(),
  specialty_id: item.specialty_id || '',
  duration: item.duration || 0,
  price: item.price || 0,
  status: item.status || 'enabled',
});

const use_service_handlers = (
  item: Partial<Service>,
  set_item: (item: Partial<Service>) => void,
) => {
  const on_number_change = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    event.stopPropagation();
    const { name, value } = event.target;
    set_item({ ...item, [name]: value === '' ? undefined : parseFloat(value) });
  };

  const on_status_change = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    set_item({ ...item, status: event.target.checked ? 'enabled' : 'disabled' });
  };

  return { on_number_change, on_status_change };
};

export { INITIAL_FORM, is_valid_service, build_service_fields, use_service_handlers };
