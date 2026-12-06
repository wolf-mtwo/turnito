import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { Product } from 'app/models/products.model';

const PATH_V1 = `${BASE_PATH.APP}/v1/products`;

const get_by_id = common.get_by_id<Product>(PATH_V1);
const find = common.find<Product>(PATH_V1);
const find_by = common.find_by<Product>(PATH_V1);
const create = common.create<Product>(PATH_V1);
const update = common.update<Product>(PATH_V1);
const remove = common.remove<Product>(PATH_V1);

export default { get_by_id, find, find_by, create, remove, update };
