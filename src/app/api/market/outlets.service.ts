import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { Area } from 'administrator/models/areas.model';

const PATH_ACCOUNTS = `${BASE_PATH.ACCOUNTS}/market/v1/outlets`;

const get_by_id = common.get_by_id<Area>(PATH_ACCOUNTS);
const find = common.find<Area>(PATH_ACCOUNTS);

export default { get_by_id, find };
