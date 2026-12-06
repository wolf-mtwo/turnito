import axios from 'axios';

import { BASE_PATH } from 'generics/constants';
import { AuthService } from './auth.service';

const PATH = `${BASE_PATH.SALES}/v1/unit-convertions`;

class ConvertionService {
  static query(query) {
    if (!query) {
      throw new Error('query is undefined');
    }

    return axios.get(`${BASE_PATH.SALES}/v1/unit-convertion`, AuthService.header());
  }

  static save(item) {
    if (!item) {
      throw new Error('item is undefined');
    }

    return axios.post(`${BASE_PATH.SALES}/v1/unit-convertion`, item);
  }

  static remove({ _id }) {
    if (!_id) {
      throw new Error('_id is undefined');
    }

    return axios.create(AuthService.header()).delete(`${PATH}/${_id}`);
  }

  static edit(item) {
    if (!item) {
      throw new Error('item is undefined');
    }

    return axios.create(AuthService.header()).put(`${PATH}/${item._id}`, item);
  }
}

export { ConvertionService };
