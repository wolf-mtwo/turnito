import axios from 'axios';

import { BASE_PATH } from 'generics/constants';
import * as common from '../../../../services/common.service';

const PATH_V1 = `${BASE_PATH.ACCOUNTS}/v1/accounts`;
const PATH_P1 = `${BASE_PATH.ACCOUNTS}/p1/accounts`;

const get_by_id = common.get_by_id(PATH_V1);
const query = common.query(PATH_V1);
const pagination = common.pagination(PATH_V1);
const update = common.update(PATH_V1);
const remove = common.remove(PATH_V1);

const create = (query, params) => {
  if (!query) {
    throw new Error('query is undefined');
  }
  if (!params) {
    throw new Error('params is undefined');
  }

  return axios.post(PATH_P1, params);
}

export default { get_by_id, query, pagination, create, update, remove };
