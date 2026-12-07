import { Route } from 'react-router';

import { WeekGrid } from './items/WeekGrid';

const routes = () => (
  <Route index={true} element={<WeekGrid />} />
);

export { routes };
