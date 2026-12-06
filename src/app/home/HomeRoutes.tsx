import { Route, Routes } from 'react-router';

import { Home } from './Home';
import { Tutorials } from './Tutorials';
import { About } from './About';

const HomeRoutes = () => (
  <Routes>
    <Route path="/home" element={<Home />} />
    <Route path="/tutorials" element={<Tutorials />} />
    <Route path="/about" element={<About />} />
  </Routes>
);

export { HomeRoutes };
