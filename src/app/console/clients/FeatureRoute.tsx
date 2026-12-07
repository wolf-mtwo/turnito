import { Route } from 'react-router';

import { Layout } from 'components/routes/v1/Layout';
import { Area } from 'administrator/models/area.model';

import { GItems } from './items/GItems';
import { ClientDetail } from './detail/ClientDetail';

const routes = (area: Area) => (
  <Route path="clients" element={<Layout />}>
    <Route index={true} element={<GItems area={area} />} />
    <Route path=":_id" element={<ClientDetail area={area} />} />
  </Route>
);

export { routes };
