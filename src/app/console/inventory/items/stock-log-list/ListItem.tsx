import React from 'react';
import moment from 'moment';

import { Flex } from 'components/grids/v5';
import { ProductIn, ProductInOperationType } from 'app/models/product-ins.model';

interface OperationTypeOption {
  key: ProductInOperationType;
  value: string;
}

interface ListItemProps {
  item: ProductIn;
  operation_types: OperationTypeOption[];
}

const get_operation_label = (operation_types: OperationTypeOption[], operation_type: ProductInOperationType) => (
  operation_types.find((type) => type.key === operation_type)?.value ?? operation_type
);

const ListItem = ({ item, operation_types }: ListItemProps) => (
  <div className="stock-log-list-item">
    <Flex direction={Flex.H} class_name="list-gap">
      <Flex.Item flex={3}>
        {moment(item.created).format('L LT')}
      </Flex.Item>
      <Flex.Item flex={2}>
        {get_operation_label(operation_types, item.operation_type)}
      </Flex.Item>
      <Flex.Item flex={5}>
        {item.description}
      </Flex.Item>
      <Flex.Item flex={1}>
        {item.operation_type === 'in' ? item.amount : 0}
      </Flex.Item>
      <Flex.Item flex={1}>
        {item.operation_type === 'out' ? item.amount : 0}
      </Flex.Item>
      <Flex.Item flex={1}>
        {Math.round(item.price_buy * 100) / 100}
      </Flex.Item>
      <Flex.Item flex={1}>
        {item.amount}
      </Flex.Item>
      <Flex.Item flex={1}>
        {Math.round(item.price_sale * 100) / 100}
      </Flex.Item>
      <Flex.Item flex={1}>
        {item.total}
      </Flex.Item>
    </Flex>
  </div>
);

export { ListItem };
