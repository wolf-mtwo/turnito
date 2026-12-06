import { useSelector } from 'react-redux';
import { Route } from 'react-router';
import { ROUTE } from './constants';

import { GItem } from './items/GItem';
import { GItems } from './items/GItems';
import { Layout } from 'components/routes/v1/Layout';

const FeatureRoute = () => {
  const { area } = useSelector((state: any) => state.apps);

  return (
    <Route path="measures" element={<Layout />}>
      <Route index={true} element={<GItems route={ROUTE} area={area} />} />
      <Route exact path="new" element={<GItem route={ROUTE} area={area} />} />
      <Route exact path=":_id" element={<GItem route={ROUTE} area={area} />} />
    </Route>
  );
};

export { FeatureRoute };
