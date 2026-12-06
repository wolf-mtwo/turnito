import { Route } from 'react-router';

import { Layout } from 'components/routes/v1/Layout';
import { Area } from 'administrator/models/area.model';

import { GItem } from './items/GItem';
import { GItems } from './items/GItems';

const routes = (area: Area) => (
  <Route path="clients" element={<Layout />}>
    <Route index={true} element={<GItems area={area} />} />
    <Route path="new" element={<GItem area={area} />} />
    <Route path=":_id" element={<GItem area={area} />} />
  </Route>
);

export { routes };
