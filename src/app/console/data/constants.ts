import { GENERIC } from 'generics/constants';

export const ROUTE = {
  LIST: `${GENERIC.APP_BASE_URL}/data`,
};

export const ITEMS_HEADER = {
  context: 'Horario',
  title: 'exportar / importar',
};

export const EXPORT_FILE_PREFIX = 'turnito';
export const EXPORT_APP = 'turnito';
// bump when the stored data shape changes, so older apps refuse newer files
export const EXPORT_VERSION = 1;
