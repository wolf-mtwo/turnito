import React from 'react';

import { Flex } from 'components/grids/v5';
import { ProductIn, ProductInOperationType } from 'app/models/product-ins.model';

import { ListItem } from './ListItem';

interface OperationTypeOption {
  key: ProductInOperationType;
  value: string;
}

interface ListProps {
  items: ProductIn[];
  operation_types: OperationTypeOption[];
}

const List = ({ items, operation_types }: ListProps) => (
  <div className="stock-log-list">
    <div className="stock-log-list-item">
      <Flex direction={Flex.H}>
        <Flex.Item flex={3}>Fecha</Flex.Item>
        <Flex.Item flex={2}>Operacion</Flex.Item>
        <Flex.Item flex={5}>Descripcion</Flex.Item>
        <Flex.Item flex={1}>Entrada</Flex.Item>
        <Flex.Item flex={1}>Salida</Flex.Item>
        <Flex.Item flex={1}>Precio</Flex.Item>
        <Flex.Item flex={1}>Cantidad</Flex.Item>
        <Flex.Item flex={1}>Precio</Flex.Item>
        <Flex.Item flex={1}>Total</Flex.Item>
      </Flex>
    </div>
    {items.map((item) => (
      <ListItem key={item._id} item={item} operation_types={operation_types} />
    ))}
  </div>
);

export { List };
