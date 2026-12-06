import React from 'react';

import { Flex } from 'components/grids/v5';
import { ProductStockRow } from 'app/models/product-stocks.model';
import { GridItem } from './GridItem';

interface GridProps {
  items: ProductStockRow[];
  on_select: (item: ProductStockRow) => void;
  on_remove: (item: ProductStockRow) => void;
  on_price_change: (item: ProductStockRow, field: 'price_buy' | 'price_sale', value: number) => void;
  on_amount_change: (item: ProductStockRow, value: number) => void;
}

const Grid = ({ items, on_select, on_remove, on_price_change, on_amount_change }: GridProps) => {
  const render_item = (item: ProductStockRow, index: number) => (
    <GridItem
      key={item._id}
      index={index + 1}
      item={item}
      on_select={on_select}
      on_remove={on_remove}
      on_price_change={on_price_change}
      on_amount_change={on_amount_change}
    />
  );

  return (
    <div className="report-history-list">
      <div className="report-list-item">
        <Flex direction={Flex.H}>
          <Flex.Item flex={1}>
            Nro
          </Flex.Item>
          <Flex.Item flex={2}>
            Código
          </Flex.Item>
          <Flex.Item flex={6}>
            Nombre
          </Flex.Item>
          <Flex.Item flex={3}>
            Ubicación
          </Flex.Item>
          <Flex.Item flex={3}>
            Precio compra
          </Flex.Item>
          <Flex.Item flex={3}>
            Precio venta
          </Flex.Item>
          <Flex.Item flex={3}>
            Cantidad
          </Flex.Item>
          <Flex.Item flex={2}>
            Mínimo
          </Flex.Item>
          <Flex.Item flex={2}>
            Máximo
          </Flex.Item>
          <Flex.Item flex={2}>
            Estado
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
