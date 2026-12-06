import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { LocalSetting } from 'app/models/local_setting.model';

const PATH_V1 = `${BASE_PATH.APP}/v1/settings`;

const get_by_id = common.get_by_id<LocalSetting>(PATH_V1);
const find = common.find<LocalSetting>(PATH_V1);
const find_by = common.find_by<LocalSetting>(PATH_V1);
const create = common.create<LocalSetting>(PATH_V1);
const update = common.update<LocalSetting>(PATH_V1);
const remove = common.remove<LocalSetting>(PATH_V1);

export default { get_by_id, find, find_by, create, remove, update };
