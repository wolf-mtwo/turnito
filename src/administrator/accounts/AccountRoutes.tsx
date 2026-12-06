import { useSelector } from 'react-redux';
import { Route, Routes } from 'react-router';

import { Accounts } from './Accounts';

import { AccountDetail } from './account/AccountDetail';
import { AccountUpdate } from './account/AccountUpdate';
import { AccountLicense } from './account/AccountLicense';
import { AccountPassword } from './account/AccountPassword';
import { Account } from './models/account.model';
// import { HomeAreaUpdate } from 'administrator/organizations/areas/HomeAreaUpdate';
import { Area } from 'administrator/models/area.model';
import { NotFound } from 'administrator/not-found/NotFound';

const AccountRoutes = () => {
  const { account } = useSelector((state: any): { account: Account | null } => state.auth);
  const { area } = useSelector((state: any): { area: Area | null } => state.apps);

  return (
    <Routes>
      <Route path="/accounts" element={<Accounts />}>
        <Route path="detail" element={<AccountDetail account={account as Account} />} />
        <Route path="update" element={<AccountUpdate account={account as Account} />} />
        <Route path="area" element={area && <HomeAreaUpdate key={area._id} area={area} />} />
        <Route path="license" element={<AccountLicense />} />
        <Route path="password" element={<AccountPassword />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export { AccountRoutes };
