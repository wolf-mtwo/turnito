import { GENERIC } from 'generics/constants';
import services from 'app/api/sales/v2';

export const service = services.product_stocks;
export const ROUTE = {
  LIST: `${GENERIC.APP_BASE_URL}/inventory`,
};

const CONTEXT = 'Inventario';
export const ITEM_HEADER = {
  context: CONTEXT,
  title: 'Inventario de un producto',
};
export const ITEMS_HEADER = {
  context: CONTEXT,
  title: 'Inventario de la sucursal',
};
export const EMPTY_LIST_MESSAGE = 'No existen productos habilitados para esta sucursal';
