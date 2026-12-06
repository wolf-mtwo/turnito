import React from 'react';
import PropTypes from 'prop-types';
import { Flex } from 'components/grids/v5';

import { ListItem } from './ListItem';

const List = ({ items, loading, on_select }) => {
  const render_item = (item, index) => (
    <ListItem key={index} index={index + 1} item={item} on_select={on_select} />
  );

  return (
    <div className="report-history-list">
      <div className="report-list-item">
        <Flex direction={Flex.H}>
          <Flex.Item flex={1}>
            Nro
          </Flex.Item>
          <Flex.Item flex={6}>
            Zona
          </Flex.Item>
          <Flex.Item flex={6}>
            Descripción
          </Flex.Item>
          <Flex.Item flex={3}>
            Fecha de creación
          </Flex.Item>
        </Flex>
      </div>
      {items.map(render_item)}
    </div>
  );
};

List.propTypes = {
  items: PropTypes.arrayOf(PropTypes.any).isRequired,
  on_select: PropTypes.func.isRequired,
};

export { List };
