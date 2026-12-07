import React, { useCallback, useState } from 'react';
import { Outlet } from 'react-router';

import { Session } from 'administrator/features/auth/session/Session';

import { Header } from '../features/header/Header';
import { Menu } from '../features/header/Menu';

import { Flex } from 'components/grids/v5';
import { VNavbar } from 'components/headers/v1';
import { Area } from 'administrator/models/area.model';

interface SettingsProps {
  area: Area;
}

const Settings = ({ area }: SettingsProps) => {
  const [link, set_link] = useState(null);
  const [links] = useState([
    { _id: '1', label: 'Información', icon: 'home', uri: 'detail' },
    { _id: '6', label: 'Horario', icon: 'schedule', uri: 'schedule' },
  ]);

  const on_select = useCallback((data: any) => {
    set_link(data);
  }, []);

  return (
    <Flex direction={Flex.H}>
      <Menu />
      <Flex.Item>
        <Flex direction={Flex.V}>
          <Session />
          <Header />
          <VNavbar link={link} links={links} on_select={on_select} />
          <Flex.Item>
            {area && <Outlet />}
          </Flex.Item>
        </Flex>
      </Flex.Item>
    </Flex>
  );
};

export { Settings };