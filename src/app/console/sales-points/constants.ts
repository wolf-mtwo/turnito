import { GENERIC } from 'generics/constants';
import services from 'app/api/sales/v2';

export const service = services.sales_points;
export const ROUTE = {
  LIST: `${GENERIC.APP_BASE_URL}/sales-points`,
};

const CONTEXT = 'Ventas';
const TITLE = 'puntos de venta';
export const ITEM_HEADER = {
  context: CONTEXT,
  title: TITLE,
  description: 'puntos de venta de los vendedores',
};
export const ITEMS_HEADER = {
  context: CONTEXT,
  title: TITLE,
  description: 'puntos de venta de los vendedores',
};
export const EMPTY_LIST_MESSAGE = 'No existen puntos de venta registrados';
