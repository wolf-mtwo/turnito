import { Route } from 'react-router';

import { Layout } from 'components/routes/v1/Layout';
import { Area } from 'administrator/models/area.model';

import { GItems } from './items/GItems';

const routes = (area: Area) => (
  <Route path="collaborators" element={<Layout />}>
    <Route index={true} element={<GItems area={area} />} />
  </Route>
);

export { routes };
