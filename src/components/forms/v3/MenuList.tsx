import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { set_selected } from 'store/slices/global/menu.slice';

import './MenuList.scss';

interface ToolbarLink {
  uri: string;
  key: string;
  label: string;
}

interface MenuListProps {
  label?: boolean;
  links: ToolbarLink[];
  on_select?: (item: ToolbarLink) => void;
}

const MenuList = ({ label = true, links, on_select }: MenuListProps) => {
  const dispatch = useDispatch();
  const { selected } = useSelector((state: any) => state.menu);
  const navigate = useNavigate();

  const on_handle_route = (item: ToolbarLink) => {
    dispatch(set_selected(item));
    navigate(item.uri);
    on_select?.(item);
  };

  const on_link_click = (event: React.MouseEvent<HTMLDivElement>) => {
    on_handle_route(links[Number(event.currentTarget.dataset.index)]);
  };

  const render_link = (link: ToolbarLink, index: number) => {
    return (
      <div
        key={index}
        data-index={index}
        className={selected && link.uri === selected.uri ? 'toolbar-list-item active' : 'toolbar-list-item'}
        onClick={on_link_click}
      >
        {label && <div className="item-label">{link.label}</div>}
      </div>
    );
  };

  return (
    <div className="toolbar-list">
      {links.map(render_link)}
    </div>
  );
};

export { MenuList };
