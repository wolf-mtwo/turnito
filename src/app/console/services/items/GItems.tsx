import React, { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Flex } from 'components/grids/v5';
import { Search } from 'components/elements/v2';
import { EmptyInfo, PageHeader } from 'components/titles/v3';
import { Area } from 'administrator/models/area.model';
import { Service } from 'app/models/services.model';
import { Specialty } from 'app/models/specialties.model';

import { ITEMS_HEADER, EMPTY_LIST_MESSAGE } from '../constants';
import { ServiceList } from '../list/ServiceList';
import { EditServiceDialog } from './EditServiceDialog';
import { NewServiceDialog } from './NewServiceDialog';

interface GItemsProps {
  area: Area;
}

interface ServicesState {
  s_services: Service[];
  s_specialties: Specialty[];
}

const select_services = (state: ServicesState) => state.s_services;
const select_specialties = (state: ServicesState) => state.s_specialties;

const GItems = ({ area }: GItemsProps) => {
  const services = useSelector(select_services);
  const all_specialties = useSelector(select_specialties);
  const [search, set_search] = useState('');
  const [editing, set_editing] = useState<Service | null>(null);

  const specialties = useMemo(() => (
    all_specialties.filter((specialty) => specialty.area_id === area._id)
  ), [all_specialties, area._id]);

  const items = useMemo(() => {
    const term = search.trim().toLowerCase();
    const specialty_name = (service: Service) => (
      specialties.find((specialty) => specialty._id === service.specialty_id)?.name || ''
    );
    return services
    .filter((service) => service.area_id === area._id)
    .filter((service) => !term || [service.name, specialty_name(service)].some((value) => value.toLowerCase().includes(term)));
  }, [services, specialties, area._id, search]);

  const on_edit = useCallback((item: Service) => {
    set_editing(item);
  }, []);

  const on_edit_close = () => {
    set_editing(null);
  };

  return (
    <Flex class_name="text-separator">
      <PageHeader config={ITEMS_HEADER}>
        <NewServiceDialog area={area} specialties={specialties} />
      </PageHeader>
      <Flex.Buttoms>
        <Search on_search={set_search} />
      </Flex.Buttoms>
      <Flex.Item>
        {(items.length === 0) && <EmptyInfo description={EMPTY_LIST_MESSAGE} />}
        {(items.length > 0) && <ServiceList items={items} specialties={specialties} on_select={on_edit} on_edit={on_edit} />}
      </Flex.Item>
      <EditServiceDialog service={editing} specialties={specialties} on_close={on_edit_close} />
    </Flex>
  );
};

export { GItems };
