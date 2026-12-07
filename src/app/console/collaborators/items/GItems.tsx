import React, { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Flex } from 'components/grids/v5';
import { Search } from 'components/elements/v2';
import { EmptyInfo, PageHeader } from 'components/titles/v3';
import { Area } from 'administrator/models/area.model';
import { Collaborator } from 'app/models/collaborators.model';

import { ITEMS_HEADER, EMPTY_LIST_MESSAGE } from '../constants';
import { CollaboratorList } from '../list/CollaboratorList';
import { EditCollaboratorDialog } from './EditCollaboratorDialog';
import { NewCollaboratorDialog } from './NewCollaboratorDialog';

interface GItemsProps {
  area: Area;
}

interface CollaboratorsState {
  s_collaborators: Collaborator[];
}

const select_collaborators = (state: CollaboratorsState) => state.s_collaborators;

const match_search = (collaborator: Collaborator, search: string) => (
  [collaborator.name, collaborator.phone, collaborator.email]
  .some((value) => value?.toLowerCase().includes(search))
);

const GItems = ({ area }: GItemsProps) => {
  const collaborators = useSelector(select_collaborators);
  const [search, set_search] = useState('');
  const [editing, set_editing] = useState<Collaborator | null>(null);

  const items = useMemo(() => {
    const term = search.trim().toLowerCase();
    return collaborators
    .filter((collaborator) => collaborator.area_id === area._id)
    .filter((collaborator) => !term || match_search(collaborator, term));
  }, [collaborators, area._id, search]);

  const on_edit = useCallback((item: Collaborator) => {
    set_editing(item);
  }, []);

  const on_edit_close = () => {
    set_editing(null);
  };

  return (
    <Flex class_name="text-separator">
      <PageHeader config={ITEMS_HEADER}>
        <NewCollaboratorDialog area={area} />
      </PageHeader>
      <Flex.Buttoms>
        <Search on_search={set_search} />
      </Flex.Buttoms>
      <Flex.Item>
        {(items.length === 0) && <EmptyInfo description={EMPTY_LIST_MESSAGE} />}
        {(items.length > 0) && <CollaboratorList items={items} on_select={on_edit} on_edit={on_edit} />}
      </Flex.Item>
      <EditCollaboratorDialog collaborator={editing} on_close={on_edit_close} />
    </Flex>
  );
};

export { GItems };
