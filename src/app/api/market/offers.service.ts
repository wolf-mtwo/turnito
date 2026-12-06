import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { Offer } from 'app/models/offers.model';

const PATH = `${BASE_PATH.APP}/market/v1/offers`;
const OUTLET_PATH = `${BASE_PATH.APP}/market/v1/outlets`;

const find_active = () => common.get_session().get<Offer[]>(PATH);

const find_by = common.find_by<Offer>(PATH);

const find_by_area = (area_id: string) => {
  if (!area_id) {
    throw new Error('area_id is undefined');
  }

  return common.get_session().get<Offer[]>(`${OUTLET_PATH}/${area_id}/offers`);
};

export default { find_active, find_by, find_by_area };
