import { Route, Routes } from 'react-router';

import { Login } from './login/Login';
import { Register } from './register/Register';

const AuthRoutes = () => (
  <Routes>
    <Route path="/register" element={<Register />} />
    <Route path="/login" element={<Login />} />
  </Routes>
);

export { AuthRoutes };
