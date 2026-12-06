import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { Client } from 'app/models/clients.model';

const PATH_V1 = `${BASE_PATH.APP}/v1/clients`;

const get_by_id = common.get_by_id<Client>(PATH_V1);
const find = common.find<Client>(PATH_V1);
const find_by = common.find_by<Client>(PATH_V1);
const create = common.create<Client>(PATH_V1);
const update = common.update<Client>(PATH_V1);
const remove = common.remove<Client>(PATH_V1);

export default {
  get_by_id,
  find,
  find_by,
  create,
  remove,
  update,
};
