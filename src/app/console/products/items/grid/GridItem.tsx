import React from 'react';
import moment from 'moment';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { IconButton } from '@mui/material';

import { Flex } from 'components/grids/v5';
import { Product } from 'app/models/products.model';

interface GridItemProps {
  index: number;
  item: Product;
  on_select: (item: Product) => void;
  on_clone: (item: Product) => void;
  sale_price?: number;
}

const GridItem = ({
  index, item, on_select, on_clone, sale_price,
}: GridItemProps) => {
  const on_click = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    on_select(item);
  };

  const on_clone_click = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    on_clone(item);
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
        <Flex.Item flex={3}>
          {sale_price !== undefined ? `$${sale_price.toFixed(2)}` : '—'}
        </Flex.Item>
        <Flex.Item flex={3}>
          {item.updated ? moment(item.updated).format('MM/DD/YYYY LT') : '—'}
        </Flex.Item>
        <Flex.Item flex={1}>
          <IconButton size="small" onClick={on_clone_click} aria-label="Clonar producto">
            <ContentCopyIcon fontSize="small" />
          </IconButton>
        </Flex.Item>
      </Flex>
    </div>
  );
};

export { GridItem };
