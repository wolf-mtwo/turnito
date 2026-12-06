import React from 'react';

import { Flex } from 'components/grids/v5';
import { SalesPoint } from 'app/models/sales-points.model';
import { GridItem } from './GridItem';

interface GridProps {
  items: SalesPoint[];
  on_select: (item: SalesPoint) => void;
}

const Grid = ({ items, on_select }: GridProps) => {
  const render_item = (item: SalesPoint, index: number) => (
    <GridItem key={item._id} index={index + 1} item={item} on_select={on_select} />
  );

  return (
    <div className="report-history-list">
      <div className="report-list-item">
        <Flex direction={Flex.H}>
          <Flex.Item flex={1}>
            Nro
          </Flex.Item>
          <Flex.Item flex={6}>
            Nombre
          </Flex.Item>
          <Flex.Item flex={9}>
            Descripción
          </Flex.Item>
        </Flex>
      </div>
      {items.map(render_item)}
    </div>
  );
};

export { Grid };
