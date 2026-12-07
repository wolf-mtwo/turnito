import { sales_app_slice } from './sales/app.slice';
import { sales_clients_slice } from './sales/clients.slice';
import { sales_product_ins_slice } from './sales/product_ins.slice';

const app_slices = [
  sales_app_slice,
  sales_clients_slice,
  sales_product_ins_slice,
] as const;

export {
  app_slices,
};
