import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { Offer } from 'app/models/offers.model';

const PATH_V1 = `${BASE_PATH.APP}/v1/offers`;

const get_by_id = common.get_by_id<Offer>(PATH_V1);
const find = common.find<Offer>(PATH_V1);
const find_by = common.find_by<Offer>(PATH_V1);
const create = common.create<Offer>(PATH_V1);
const update = common.update<Offer>(PATH_V1);
const remove = common.remove<Offer>(PATH_V1);

export default {
  get_by_id,
  find,
  find_by,
  create,
  remove,
  update,
};
