import { GENERIC } from 'generics/constants';

export const ROUTE = {
  LIST: `${GENERIC.APP_BASE_URL}/clients`,
  NEW: 'new',
};

const CONTEXT = 'Ventas';
const TITLE = 'clientes';
export const ITEM_HEADER = {
  context: CONTEXT,
  title: TITLE,
};
export const ITEMS_HEADER = {
  context: CONTEXT,
  title: TITLE,
};
export const EMPTY_LIST_MESSAGE = 'No existen clientes registrados';
export const NEW_BUTTON_LABEL = 'Registrar nuevo cliente';
