import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { ProductStock, ProductStockWithProduct } from 'app/models/product-stocks.model';

const PATH_V1 = `${BASE_PATH.APP}/v1/product-stocks`;
const PATH_V2 = `${BASE_PATH.APP}/v2/inventory`;

const get_by_id = common.get_by_id<ProductStockWithProduct>(PATH_V2);
const find = common.find<ProductStockWithProduct>(PATH_V2);
const find_page = common.find_by<ProductStockWithProduct>(PATH_V2);
const find_by = common.find_by<ProductStock>(PATH_V1);
const create = common.create<ProductStock>(PATH_V1);
const update = common.update<ProductStock>(PATH_V1);
const remove = common.remove<ProductStock>(PATH_V1);

const find_v1 = common.find<ProductStock>(PATH_V1);

const increase = (_id: string, params: Record<string, any>) => (
  common.get_session().post(`${PATH_V2}/${_id}/amount`, params)
);

export default {
  get_by_id,
  find,
  find_page,
  find_by,
  create,
  remove,
  update,

  find_v1,
  increase,
};
