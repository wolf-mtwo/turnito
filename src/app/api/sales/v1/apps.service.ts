import { BASE_PATH } from 'generics/constants';
import * as common from '../services/common.service';

const PATH_V2 = `${BASE_PATH.ACCOUNTS}/v2/apps/organization/monitor`;

const get_by_id = common.get_by_id(PATH_V2);
const query = common.query(PATH_V2);
const pagination = common.pagination(PATH_V2);
const create = common.create(PATH_V2);
const update = common.update(PATH_V2);
const remove = common.remove(PATH_V2);

export default { get_by_id, query, pagination, create, remove, update };
