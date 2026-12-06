import axios from 'axios';

import { header } from './auth.service';

const session = axios.create(header());

const get_by_id = (PATH) => {
  return (_id) => {
    if (!_id) {
      throw new Error('_id is undefined');
    }
  
    return session.get(`${PATH}/${_id}`);
  }
};

const query = (PATH) => {
  return (params) => {
    if (!params) {
      throw new Error('params is undefined');
    }
  
    return session.get(PATH, { params });
  }
};

const pagination = (PATH) => {
  return (pagination, params) => {
    if (!pagination) {
      throw new Error('pagination is undefined');
    }
    if (!params) {
      throw new Error('params is undefined');
    }
  
    return session.get(`${PATH}/page/${pagination.page}/limit/${pagination.limit}`, { params });
  }
};

const create = (PATH) => {
  return (params) => {
    if (!params) {
      throw new Error('params is undefined');
    }
  
    return session.post(PATH, params);
  }
};

const update = (PATH) => {
  return (params) => {
    if (!params) {
      throw new Error('params is undefined');
    }
  
    return session.put(`${PATH}/${params._id}`, params);
  }
};

const remove = (PATH) => {
  return (params) => {
    if (!params) {
      throw new Error('params is undefined');
    }
  
    return session.delete(`${PATH}/${params._id}`);
  }
};

export { session, get_by_id, query, pagination, create, update, remove };
