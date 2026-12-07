import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes } from 'react-router';

import { Console } from './Console';

import { routes as sales_point_routes } from './console/sales-points/FeatureRoute';
import { routes as client_routes } from './console/clients/FeatureRoute';
import { routes as schedule_routes } from './console/schedule/FeatureRoute';
import { routes as specialty_routes } from './console/specialties/FeatureRoute';
import { routes as service_routes } from './console/services/FeatureRoute';
import { routes as collaborator_routes } from './console/collaborators/FeatureRoute';
import { routes as data_routes } from './console/data/FeatureRoute';

import { Area } from 'administrator/models/area.model';
import { GENERIC } from 'generics/constants';
import { MenuOption, set_helper_options, set_main_option, set_session_option } from 'store/slices/global/menu.slice';

const SESSION_OPTIONS: MenuOption[] = [
  { key: 'shop', label: 'Punto de venta', uri: '/kiosk/point' },
];

const MAIN_OPTIONS: MenuOption[] = [
  { key: 'schedule', label: 'Horario', uri: GENERIC.APP_BASE_URL },
  { key: 'appointments', label: 'Citas', uri: `${GENERIC.APP_BASE_URL}/appointments` },
  // { key: 'shopping_basket', label: 'Punto de ventas', uri: `${GENERIC.APP_BASE_URL}/sales-points` },
  { key: 'people', label: 'Clientes', uri: `${GENERIC.APP_BASE_URL}/clients` },
  { key: 'services', label: 'Servicios', uri: `${GENERIC.APP_BASE_URL}/services` },
  { key: 'specialties', label: 'Especialidades', uri: `${GENERIC.APP_BASE_URL}/specialties` },
  { key: 'collaborators', label: 'Colaboradores', uri: `${GENERIC.APP_BASE_URL}/collaborators` },
  { key: 'data', label: 'Ex/Import', uri: `${GENERIC.APP_BASE_URL}/data` },
];

const HELPER_OPTIONS: MenuOption[] = [
  { key: 'tutorials', label: 'Tutoriales', uri: '/tutorials', variant: 'text' },
  { key: 'about', label: 'Acerca de', uri: '/about', variant: 'text' },
  { key: 'github', label: 'GitHub', uri: 'https://github.com/wolf-mtwo/turnito', variant: 'text' },
];

const ConsoleRoutes = () => {
  const dispatch = useDispatch();
  const { area } = useSelector((state: any): { area: Area } => state.apps);

  useEffect(() => {
    dispatch(set_session_option(SESSION_OPTIONS));
    dispatch(set_main_option(MAIN_OPTIONS));
    dispatch(set_helper_options(HELPER_OPTIONS));
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/" element={<Console />}>
        {schedule_routes(area)}
        {sales_point_routes(area)}
        {client_routes(area)}
        {specialty_routes(area)}
        {service_routes(area)}
        {collaborator_routes(area)}
        {data_routes()}
      </Route>
    </Routes>
  );
};

export { ConsoleRoutes };
