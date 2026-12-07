import { GENERIC } from 'generics/constants';
import services from 'app/api/sales/v2';

export const service = services.clients;
export const ROUTE = {
  LIST: `${GENERIC.APP_BASE_URL}/clients`,
  NEW: 'new',
};

const CONTEXT = 'Ventas';
const TITLE = 'clientes';
export const ITEM_HEADER = {
  context: CONTEXT,
  title: TITLE,
  description: 'area de creacion y edicion de clientes',
};
export const ITEMS_HEADER = {
  context: CONTEXT,
  title: TITLE,
  description: 'lista de clientes',
};
export const EMPTY_LIST_MESSAGE = 'No existen clientes registrados';
export const NEW_BUTTON_LABEL = 'Registrar nuevo cliente';
