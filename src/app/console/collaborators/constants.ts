import { GENERIC } from 'generics/constants';

export const ROUTE = {
  LIST: `${GENERIC.APP_BASE_URL}/collaborators`,
};

const CONTEXT = 'Horario';
const TITLE = 'colaboradores';
export const ITEMS_HEADER = {
  context: CONTEXT,
  title: TITLE,
};
export const EMPTY_LIST_MESSAGE = 'No existen colaboradores registrados';
export const NEW_BUTTON_LABEL = 'Registrar nuevo colaborador';
