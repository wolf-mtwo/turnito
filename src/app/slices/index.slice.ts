import { sales_app_slice } from './sales/app.slice';
import { sales_clients_slice } from './sales/clients.slice';
import { sales_product_ins_slice } from './sales/product_ins.slice';
import { s_appointments_slice } from './schedule/appointments.slice';
import { s_collaborators_slice } from './schedule/collaborators.slice';
import { s_services_slice } from './schedule/services.slice';
import { s_settings_slice } from './schedule/settings.slice';
import { s_specialties_slice } from './schedule/specialties.slice';

const app_slices = [
  sales_app_slice,
  sales_clients_slice,
  sales_product_ins_slice,
  s_settings_slice,
  s_specialties_slice,
  s_services_slice,
  s_collaborators_slice,
  s_appointments_slice,
] as const;

export {
  app_slices,
};
