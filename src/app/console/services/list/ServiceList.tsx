import React from 'react';

import { Flex } from 'components/grids/v5';
import { Service } from 'app/models/services.model';
import { Specialty } from 'app/models/specialties.model';

import { ServiceListItem } from './ServiceListItem';

import './ServiceList.scss';

interface ServiceListProps {
  items?: Service[];
  specialties: Specialty[];
  on_select: (item: Service) => void;
  on_edit: (item: Service) => void;
}

const ServiceList = ({ items = [], specialties, on_select, on_edit }: ServiceListProps) => {
  const find_specialty = (specialty_id: string) => (
    specialties.find((specialty) => specialty._id === specialty_id)
  );

  const render_item = (data: Service) => (
    <ServiceListItem
      key={data._id}
      item={data}
      specialty={find_specialty(data.specialty_id)}
      on_select={on_select}
      on_edit={on_edit}
    />
  );

  return (
    <Flex.Item>
      <div className="service-list">
        <div className="service-list-header">
          <span>Servicio</span>
          <span>Especialidad</span>
          <span>Duración</span>
          <span>Precio</span>
          <span>Estado</span>
          <span>Acciones</span>
        </div>
        {items.map(render_item)}
      </div>
    </Flex.Item>
  );
};

export { ServiceList };
