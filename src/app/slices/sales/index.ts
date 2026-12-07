import { sales_app_slice } from './app.slice';
import { sales_clients_slice } from './clients.slice';
import { sales_product_ins_slice } from './product_ins.slice';

export default {
  sales_app: sales_app_slice.actions,
  sales_clients: sales_clients_slice.actions,
  sales_product_ins: sales_product_ins_slice.actions,
};
