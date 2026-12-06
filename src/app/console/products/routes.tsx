import { Route } from 'react-router';

import { Layout } from 'components/routes/v1/Layout';

import { GItem } from './items/GItem';
import { GItemCam } from './items/GItemCam';
import { GItems } from './items/GItems';
import { Edit } from './items/Edit';
import { NewProductMockup } from './items/NewProductMockup';
import { ProductViewMockup } from './items/ProductViewMockup';

const routes = (area) => (
  <Route path="products" element={<Layout />}>
    <Route index={true} element={<GItems area={area} />} />
    <Route path="new" element={<Edit area={area} />} />
    <Route path="new-mockup" element={<NewProductMockup />} />
    <Route path="view-mockup" element={<ProductViewMockup />} />
    <Route path="newcam" element={<GItemCam area={area} />} />
    <Route path=":_id" element={<GItem area={area} />} />
  </Route>
);

export { routes };
