import React, { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Flex } from 'components/grids/v5';
import { LinearList } from 'components/lists/v2';
import { Search } from 'components/elements/v2';
import { EmptyInfo, PageHeader } from 'components/titles/v3';
import { Area } from 'administrator/models/area.model';
import { Specialty } from 'app/models/specialties.model';

import { ITEMS_HEADER, EMPTY_LIST_MESSAGE } from '../constants';
import { EditSpecialtyDialog } from './EditSpecialtyDialog';
import { NewSpecialtyDialog } from './NewSpecialtyDialog';

interface GItemsProps {
  area: Area;
}

interface SpecialtiesState {
  s_specialties: Specialty[];
}

const select_specialties = (state: SpecialtiesState) => state.s_specialties;

const GItems = ({ area }: GItemsProps) => {
  const specialties = useSelector(select_specialties);
  const [search, set_search] = useState('');
  const [editing, set_editing] = useState<Specialty | null>(null);

  const items = useMemo(() => {
    const term = search.trim().toLowerCase();
    return specialties
    .filter((specialty) => specialty.area_id === area._id)
    .filter((specialty) => !term || specialty.name.toLowerCase().includes(term));
  }, [specialties, area._id, search]);

  const on_select = useCallback((item: Specialty) => {
    set_editing(item);
  }, []);

  const on_edit_close = () => {
    set_editing(null);
  };

  return (
    <Flex class_name="text-separator">
      <PageHeader config={ITEMS_HEADER}>
        <NewSpecialtyDialog area={area} />
      </PageHeader>
      <Flex.Buttoms>
        <Search on_search={set_search} />
      </Flex.Buttoms>
      <Flex.Item>
        {(items.length === 0) && <EmptyInfo description={EMPTY_LIST_MESSAGE} />}
        {(items.length > 0) && <LinearList items={items} on_select={on_select} on_edit={on_select} />}
      </Flex.Item>
      <EditSpecialtyDialog specialty={editing} on_close={on_edit_close} />
    </Flex>
  );
};

export { GItems };
