import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { ProductIn } from 'app/models/product-ins.model';

const PATH_V2 = `${BASE_PATH.APP}/v2/product-ins`;

const get_by_id = common.get_by_id<ProductIn>(PATH_V2);
const find = common.find<ProductIn>(PATH_V2);
const find_by = common.find_by<ProductIn>(PATH_V2);
const create = common.create<ProductIn>(PATH_V2);
const update = common.update<ProductIn>(PATH_V2);
const remove = common.remove<ProductIn>(PATH_V2);

export default {
  get_by_id,
  find,
  find_by,
  create,
  remove,
  update,
};
