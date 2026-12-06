import React from 'react';

import { Flex } from 'components/grids/v5';
import { Product } from 'app/models/products.model';
import { GridItem } from './GridItem';

interface GridProps {
  items: Product[];
  on_select: (item: Product) => void;
  on_clone: (item: Product) => void;
  sale_prices: Record<string, number>;
}

const Grid = ({ items, on_select, on_clone, sale_prices }: GridProps) => {
  const render_item = (item: Product, index: number) => (
    <GridItem key={item._id} index={index + 1} item={item} on_select={on_select} on_clone={on_clone} sale_price={sale_prices[item._id]} />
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
          <Flex.Item flex={3}>
            Precio venta
          </Flex.Item>
          <Flex.Item flex={3}>
            Actualizado
          </Flex.Item>
          <Flex.Item flex={1} />
        </Flex>
      </div>
      {items.map(render_item)}
    </div>
  );
};

export { Grid };
