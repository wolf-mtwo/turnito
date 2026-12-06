import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { SalesPoint } from 'app/models/sales-points.model';

const PATH_V1 = `${BASE_PATH.APP}/v1/sales-points`;

const get_by_id = common.get_by_id<SalesPoint>(PATH_V1);
const find = common.find<SalesPoint>(PATH_V1);
const find_by = common.find_by<SalesPoint>(PATH_V1);
const create = common.create<SalesPoint>(PATH_V1);
const update = common.update<SalesPoint>(PATH_V1);
const remove = common.remove<SalesPoint>(PATH_V1);

export default {
  get_by_id,
  find,
  find_by,
  create,
  remove,
  update,
};
