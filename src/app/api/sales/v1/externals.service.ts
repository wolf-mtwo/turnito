import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { External } from 'app/models/externals.model';

const PATH_V1 = `${BASE_PATH.ACCOUNTS}/v2/externals`;

const get_by_id = common.get_by_id<External>(PATH_V1);
const find = common.find<External>(PATH_V1);
const find_by = common.find_by<External>(PATH_V1);
const create = common.create<External>(PATH_V1);
const update = common.update<External>(PATH_V1);
const remove = common.remove<External>(PATH_V1);

export default { get_by_id, find, find_by, create, remove, update };
