import { useSelector } from 'react-redux';
import { Toaster } from 'sonner';
import { BrowserRouter } from 'react-router';
import { Dimmer } from 'components/elements/v2';
import { Screen } from 'components/screens/v2';
import { BACKGROUND } from 'generics/constants';

import { Account } from './administrator/features/auth/session/Account';

import { AuthRoutes } from './administrator/features/auth/AuthRoutes';

import { ConsoleRoutes } from './app/ConsoleRoutes';

import { AccountRoutes } from './administrator/accounts/AccountRoutes';
// import { SettingRoutes } from './administrator/settings/SettingRoutes';
// import { ConfigurationRoutes } from './administrator/organizations/ConfigurationRoutes';
import { HomeRoutes } from 'app/home/HomeRoutes';
import { SettingRoutes } from 'administrator/settings/SettingRoutes';

const ROUTER_BASENAME = process.env.BASE_URL || '/';

const App = () => {
  const { loading } = useSelector((state: any) => state.loading);

  return (
    <Screen background={BACKGROUND}>
      <Toaster />
      <Account />
      <Dimmer active={loading}>
        <BrowserRouter basename={ROUTER_BASENAME}>
          <HomeRoutes />
          <ConsoleRoutes />

          <AuthRoutes />
          <AccountRoutes />
          <SettingRoutes />
          {/* <ConfigurationRoutes /> */}
        </BrowserRouter>
      </Dimmer>
    </Screen>
  );
};

export default App;
