import { Route } from 'react-router';

import { Layout } from 'components/routes/v1/Layout';

import { GItems } from './items/GItems';

const routes = () => (
  <Route path="data" element={<Layout />}>
    <Route index={true} element={<GItems />} />
  </Route>
);

export { routes };
