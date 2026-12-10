import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router';

import { BACKGROUND, GENERIC } from 'generics/constants';
import { Screen } from 'components/screens/v2';
import { Flex } from 'components/grids/v5';
import { Session } from 'administrator/features/auth/session/Session';

import { Header } from '../administrator/features/header/Header';
import { Menu } from '../administrator/features/header/Menu';
import { BusinessWelcomeDialog } from './console/business/BusinessWelcomeDialog';

const Console = () => {
  const { area } = useSelector((state: any) => state.apps);
  const { token } = useSelector((state: any) => state.auth);

  if (!token && !GENERIC.IS_SERVERLESS) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Flex direction={Flex.H}>
      <Menu />
      <Flex.Item>
        <Flex direction={Flex.V}>
          <Session />
          <Header />
          <Flex.Item>
            {area && <Outlet />}
            {area && <BusinessWelcomeDialog />}
          </Flex.Item>
        </Flex>
      </Flex.Item>
    </Flex>
  );
};

export { Console };
