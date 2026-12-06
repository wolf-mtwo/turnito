import axios from 'axios';

import { BASE_PATH } from 'generics/constants';
import { AuthService } from './auth.service';

const PATH = `${BASE_PATH.SALES}/v1/stocks`;
const PATH_V2 = `${BASE_PATH.SALES}/v2/stocks`;

const query = (params) => {
  if (!params) {
    throw new Error('params is undefined');
  }

  return axios.create(AuthService.header()).get(PATH_V2, { params });
};

const pagination = (params, config) => {
  if (!params) {
    throw new Error('params is undefined');
  }

  return axios.create(AuthService.header()).get(`${PATH}/page/${config.page}/limit/${config.limit}`, { params });
};

const create = (params) => {
  if (!params) {
    throw new Error('params is undefined');
  }

  return axios.create(AuthService.header()).post(PATH, params);
};

const increase = (params) => {
  if (!params) {
    throw new Error('params is undefined');
  }

  return axios.create(AuthService.header()).post(`${PATH_V2}/${params.stock_id}/amount`, params);
};

const edit = (params) => {
  if (!params) {
    throw new Error('params is undefined');
  }

  return axios.create(AuthService.header()).put(`${PATH}/${params._id}`, params);
};

const remove = (params) => {
  if (!params) {
    throw new Error('params is undefined');
  }

  return axios.create(AuthService.header()).delete(`${PATH}/${params._id}`);
};

export { increase, query, pagination, create, remove, edit };
