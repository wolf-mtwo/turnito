import { Organization } from 'administrator/models/organization.model';

export const types = {
  ORGANIZATIONS_SET: 'organizations-set',
  ORGANIZATIONS_SET_ONE: 'organizations-set-one',
  ORGANIZATIONS_UPDATE: 'organizations-update',
  ORGANIZATIONS_REMOVE: 'organizations-remove',
};

const set = (data: Organization[]) => ({
  type: types.ORGANIZATIONS_SET,
  data,
});

const set_one = (data: Organization) => ({
  type: types.ORGANIZATIONS_SET_ONE,
  data,
});

const update = (data: Organization) => ({
  type: types.ORGANIZATIONS_UPDATE,
  data,
});

const remove = (data: Organization) => ({
  type: types.ORGANIZATIONS_REMOVE,
  data,
});

export default { set, set_one, update, remove };
