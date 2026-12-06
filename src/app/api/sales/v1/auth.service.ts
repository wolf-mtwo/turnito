import { BASE_PATH } from 'generics/constants';
import * as common from '../services/common.service';

const login = (params) => {
  if (!params) {
    throw new Error('params is undefined');
  }

  return common.session.post(`${BASE_PATH.ACCOUNTS}/p1/auth/login`, params);
}

export default { login };
