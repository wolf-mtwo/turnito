import { GENERIC } from 'generics/constants';

export const ROUTE = {
  SCHEDULE: GENERIC.APP_BASE_URL,
  APPOINTMENTS: `${GENERIC.APP_BASE_URL}/appointments`,
};

export const SCHEDULE_HEADER = {
  context: 'Agenda',
  title: 'horario',
};

export const APPOINTMENTS_HEADER = {
  context: 'Agenda',
  title: 'próximas citas',
};
export const EMPTY_APPOINTMENTS_MESSAGE = 'No existen citas para mostrar';

// index = Date.getDay (0 = sunday)
export const DAY_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

// index = Date.getMonth
export const MONTH_NAMES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

// all days, monday first
export const ALL_DAYS = [1, 2, 3, 4, 5, 6, 0];

// monday first
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];
