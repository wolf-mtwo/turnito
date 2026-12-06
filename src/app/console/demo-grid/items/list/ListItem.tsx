import React from 'react';
import moment from 'moment';
import PropTypes from 'prop-types';
import { Flex } from 'components/grids/v5';

const ListItem = ({ index, item, on_select }) => {
  const on_click = (e: any) => {
    e.stopPropagation();
    on_select(item);
  };

  return (
    <div className="report-list-item" onClick={on_click}>
      <Flex direction={Flex.H} class_name='list-gap'>
        <Flex.Item flex={1}>
          {index}
        </Flex.Item>
        <Flex.Item flex={6}>
          {item.name}
        </Flex.Item>
        <Flex.Item flex={6}>
          {item.description}
        </Flex.Item>
        <Flex.Item flex={3}>
          {moment(item.created).fromNow()}
        </Flex.Item>
      </Flex>
    </div>
  );
};

ListItem.propTypes = {
  index: PropTypes.number.isRequired,
  item: PropTypes.any.isRequired,
  on_select: PropTypes.func.isRequired,
};

export { ListItem };
