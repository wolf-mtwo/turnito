import axios from 'axios';

import { BASE_PATH } from 'generics/constants';
import { AuthService } from './auth.service';

const PATH = `${BASE_PATH.SALES}/v1/sales`;
const PATH_V2 = `${BASE_PATH.SALES}/v2/sales`;

const query_by_id = (_id) => {
  if (!_id) {
    throw new Error('_id is undefined');
  }

  return axios.create(AuthService.header()).get(`${PATH_V2}/${_id}`);
};

const query = (params) => {
  if (!params) {
    throw new Error('params is undefined');
  }

  return axios.create(AuthService.header()).get(PATH, { params });
};

const pagination = (config, params) => {
  // eslint-disable-next-line
  console.log('FIXME: DEPRECATED');

  if (!config) {
    throw new Error('pagination is undefined');
  }
  if (!params) {
    throw new Error('params is undefined');
  }

  return axios.create(AuthService.header()).get(`${PATH_V2}/page/${config.page}/limit/${config.limit}`, { params });
};

const create = (params, payload) => {
  if (!params) {
    throw new Error('params is undefined');
  }
  if (!payload) {
    throw new Error('payload is undefined');
  }

  return axios.create(AuthService.header()).post(PATH, payload);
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

export { query_by_id, query, pagination, create, remove, edit };
