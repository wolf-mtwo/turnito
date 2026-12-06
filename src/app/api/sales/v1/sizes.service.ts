import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { Size } from 'app/models/sizes.model';

const PATH_V1 = `${BASE_PATH.APP}/v1/sizes`;

const get_by_id = common.get_by_id<Size>(PATH_V1);
const find = common.find<Size>(PATH_V1);
const find_by = common.find_by<Size>(PATH_V1);
const create = common.create<Size>(PATH_V1);
const update = common.update<Size>(PATH_V1);
const remove = common.remove<Size>(PATH_V1);

export default { get_by_id, find, find_by, create, remove, update };
