import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes } from 'react-router';

import { Console } from './Console';

import { routes as product_routes } from './console/products/routes';
import { routes as inventory_routes } from './console/inventory/FeatureRoute';
import { routes as sales_point_routes } from './console/sales-points/FeatureRoute';
import { routes as client_routes } from './console/clients/FeatureRoute';

import { Area } from 'administrator/models/area.model';
import { GENERIC } from 'generics/constants';
import { MenuOption, set_helper_options, set_main_option, set_session_option } from 'store/slices/global/menu.slice';
import { NotFound } from 'administrator/not-found/NotFound';

const SESSION_OPTIONS: MenuOption[] = [
  { key: 'shop', label: 'Punto de venta', uri: '/kiosk/point' },
];

const MAIN_OPTIONS: MenuOption[] = [
  { key: 'home', label: 'Inicio', uri: GENERIC.APP_BASE_URL },
  { key: 'boxes', label: 'Inventario', uri: `${GENERIC.APP_BASE_URL}/inventory` },
  { key: 'shopping_cart', label: 'Productos', uri: `${GENERIC.APP_BASE_URL}/products` },
  { key: 'gift', label: 'Ofertas', uri: `${GENERIC.APP_BASE_URL}/offers` },
  { key: 'shopping_basket', label: 'Punto de ventas', uri: `${GENERIC.APP_BASE_URL}/sales-points` },
  { key: 'people', label: 'Clientes', uri: `${GENERIC.APP_BASE_URL}/clients` },
];

const HELPER_OPTIONS: MenuOption[] = [
  { key: 'tutorials', label: 'Tutoriales', uri: '/tutorials', variant: 'text' },
  { key: 'about', label: 'Acerca de', uri: '/about', variant: 'text' },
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
        {product_routes(area)}
        {inventory_routes()}
        {sales_point_routes(area)}
        {client_routes(area)}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export { ConsoleRoutes };
