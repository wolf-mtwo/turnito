import { GENERIC } from 'generics/constants';
import services from 'app/api/sales/v1';

export const service = services.products;
export const ROUTE = {
  LIST: `${GENERIC.APP_BASE_URL}/products`,
};

const CONTEXT = 'Productos';
const TITLE = 'lista de productos';
export const ITEM_HEADER = {
  context: CONTEXT,
  title: TITLE,
};
export const ITEMS_HEADER = {
  context: CONTEXT,
  title: TITLE,
};
export const EMPTY_LIST_MESSAGE = 'No existen productos registrados';
