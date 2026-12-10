import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Flex } from 'components/grids/v5';
import { OrganizationCreateModal } from './modals/OrganizationCreateModal';
import { MenuList, WButton } from 'components/forms/v3';
import { HFlex } from 'components';
import { close_drawer } from 'store/slices/global/drawer.slice';
import { DrawerToggle } from './DrawerToggle';

import './Menu.scss';

const DRAWER_SIZE = 250;
// same breakpoint HFlex uses for mobile
const MOBILE_QUERY = '(max-width: 768px)';

const Menu = () => {
  const dispatch = useDispatch();
  const { account } = useSelector((state: any) => state.auth);
  const { area } = useSelector((state: any) => state.apps);
  const { areas } = useSelector((state: any) => state.areas);
  const { visible } = useSelector((state: any) => state.drawer);
  const { session_option, main_option, administration_option } = useSelector((state: any) => state.menu);
  const [open, set_open] = useState(false);

  const on_create_organization_click = () => {
    set_open(true);
  };

  const on_menu_select = () => {
    if (window.matchMedia(MOBILE_QUERY).matches) {
      dispatch(close_drawer());
    }
  };

  const render_create_organization = () => (
    <div className="administrator-create-content">
      <WButton label="Crear organización" on_click={on_create_organization_click} />
      <OrganizationCreateModal open={open} set_open={set_open} />
    </div>
  );

  if (!visible) {
    return null;
  }

  return (
    <HFlex size={DRAWER_SIZE} only={['mobile', 'computer', 'screen']}>
      <Flex direction={Flex.V} class_name="menu-drawer">
        <Flex.Scrap>
          <div className="menu-header">
            <DrawerToggle />
            {area && <h3 className="menu-header-title">{area.name}</h3>}
          </div>
          <MenuList links={main_option} on_select={on_menu_select} />

          <h3 className="administrator-title">Administración</h3>
          <MenuList links={administration_option} on_select={on_menu_select} />
        </Flex.Scrap>
      </Flex>
    </HFlex>
  );
};

export { Menu };
