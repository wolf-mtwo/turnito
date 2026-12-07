import React from 'react';

import { Flex } from 'components/grids/v5';
import { Collaborator } from 'app/models/collaborators.model';

import { CollaboratorListItem } from './CollaboratorListItem';

import './CollaboratorList.scss';

interface CollaboratorListProps {
  items?: Collaborator[];
  on_select: (item: Collaborator) => void;
  on_edit: (item: Collaborator) => void;
}

const CollaboratorList = ({ items = [], on_select, on_edit }: CollaboratorListProps) => {
  const render_item = (data: Collaborator) => (
    <CollaboratorListItem key={data._id} item={data} on_select={on_select} on_edit={on_edit} />
  );

  return (
    <Flex.Item>
      <div className="collaborator-list">
        {items.map(render_item)}
      </div>
    </Flex.Item>
  );
};

export { CollaboratorList };
