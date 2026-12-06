import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { KioskCategory } from 'app/models/kiosk-categories.model';

const PATH_V1 = `${BASE_PATH.APP}/v1/kiosk-categories`;

const get_by_id = common.get_by_id<KioskCategory>(PATH_V1);
const find = common.find<KioskCategory>(PATH_V1);
const find_by = common.find_by<KioskCategory>(PATH_V1);
const create = common.create<KioskCategory>(PATH_V1);
const update = common.update<KioskCategory>(PATH_V1);
const remove = common.remove<KioskCategory>(PATH_V1);

export default { get_by_id, find, find_by, create, remove, update };
