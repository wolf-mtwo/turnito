import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { Banner } from 'app/models/banners.model';

const PATH_V1 = `${BASE_PATH.APP}/v1/banners`;

const get_by_id = common.get_by_id<Banner>(PATH_V1);
const find = common.find<Banner>(PATH_V1);
const find_by = common.find_by<Banner>(PATH_V1);
const create = common.create<Banner>(PATH_V1);
const update = common.update<Banner>(PATH_V1);
const remove = common.remove<Banner>(PATH_V1);

export default { get_by_id, find, find_by, create, remove, update };
