import React from 'react';

import { Flex } from 'components/grids/v5';
import { SalesPoint } from 'app/models/sales-points.model';

interface GridItemProps {
  index: number;
  item: SalesPoint;
  on_select: (item: SalesPoint) => void;
}

const GridItem = ({ index, item, on_select }: GridItemProps) => {
  const on_click = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    on_select(item);
  };

  return (
    <div className="report-list-item" onClick={on_click}>
      <Flex direction={Flex.H} class_name="list-gap">
        <Flex.Item flex={1}>
          {index}
        </Flex.Item>
        <Flex.Item flex={6}>
          {item.name}
        </Flex.Item>
        <Flex.Item flex={9}>
          {item.description}
        </Flex.Item>
      </Flex>
    </div>
  );
};

export { GridItem };
