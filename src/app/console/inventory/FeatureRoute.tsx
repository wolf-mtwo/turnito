import { Route } from 'react-router';

import { Layout } from 'components/routes/v1/Layout';

import { GItem } from './items/GItem';
import { GItems } from './items/GItems';

const routes = () => (
  <Route path="inventory" element={<Layout />}>
    <Route index={true} element={<GItems />} />
    <Route exact path=":_id" element={<GItem />} />
  </Route>
);

export { routes };
