import { Route } from 'react-router';

import { Area } from 'administrator/models/area.model';

import { WeekGrid } from './items/WeekGrid';
import { GItems as AppointmentItems } from './appointments/items/GItems';

const routes = (area: Area) => (
  <>
    <Route index={true} element={<WeekGrid area={area} />} />
    <Route path="appointments" element={<AppointmentItems area={area} />} />
  </>
);

export { routes };
