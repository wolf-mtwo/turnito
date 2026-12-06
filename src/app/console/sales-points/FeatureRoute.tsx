import { Route } from 'react-router';

import { Layout } from 'components/routes/v1/Layout';

import { GItem } from './items/GItem';
import { GItems } from './items/GItems';

const routes = (area) => (
  <Route path="sales-points" element={<Layout />}>
    <Route index={true} element={<GItems area={area} />} />
    <Route exact path="new" element={<GItem area={area} />} />
    <Route exact path=":_id" element={<GItem area={area} />} />
  </Route>
);

export { routes };
