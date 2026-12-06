import axios from 'axios';

import { BASE_PATH } from 'generics/constants';
import { AuthService } from './auth.service';

const PATH = `${BASE_PATH.SALES}/v1/sales-points`;
const PATH_V2 = `${BASE_PATH.SALES}/v2/sales-points`;

const query = (params) => {
  if (!params) {
    throw new Error('params is undefined');
  }

  return axios.create(AuthService.header()).get(PATH, { params });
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

const store_cart = (params, payload) => {
  if (!params) {
    throw new Error('params is undefined');
  }
  if (!payload) {
    throw new Error('params is undefined');
  }

  return axios.create(AuthService.header()).post(`${PATH_V2}/${params._id}/sales`, payload);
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

const find_daily_total = (query_params, params) => {
  if (!query_params._id) {
    throw new Error('_id is undefined');
  }
  if (!query_params.account_id) {
    throw new Error('_id is undefined');
  }

  return axios.create(AuthService.header()).get(
    `${PATH_V2}/${query_params._id}/accounts/${query_params.account_id}/daily`, { params },
  )
  .catch(({ response }) => {
    // eslint-disable-next-line
    console.log(response.data);
    throw response.data;
  });
};

export { query, pagination, create, store_cart, remove, edit, find_daily_total };
