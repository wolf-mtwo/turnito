import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { ProductStockWithProduct } from 'app/models/product-stocks.model';

const PATH = `${BASE_PATH.APP}/market/v1/products`;
const OUTLET_PATH = `${BASE_PATH.APP}/market/v1/outlets`;

const find = common.find<ProductStockWithProduct>(PATH);
const find_by = common.find_by<ProductStockWithProduct>(PATH);
const get_by_id = common.get_by_id<ProductStockWithProduct>(PATH);

const get_by_area = (area_id: string, product_id: string) => {
  if (!area_id) {
    throw new Error('area_id is undefined');
  }
  if (!product_id) {
    throw new Error('product_id is undefined');
  }

  return common.get_session().get<ProductStockWithProduct>(`${OUTLET_PATH}/${area_id}/products/${product_id}`);
};

export default { find, find_by, get_by_id, get_by_area };
