import { BASE_PATH, GENERIC } from 'generics/constants';
import { common } from 'generics/services/v4';
import { Organization } from 'administrator/models/organization.model';

const DEFAULT_PATH_V2 = `${BASE_PATH.ACCOUNTS}/v2/organizations`;
const GET_PATH_V2 = `${BASE_PATH.ACCOUNTS}/v2/apps/organizations`;
const PATH_V2 = `${BASE_PATH.ACCOUNTS}/v2/apps/organizations/${GENERIC.APP_CODE}`;

const get_by_id = common.get_by_id<Organization>(DEFAULT_PATH_V2);
const find = common.find<Organization>(GET_PATH_V2);
const find_by = common.find_by<Organization>(PATH_V2);
const create = common.create<Organization>(PATH_V2);
const update = common.update<Organization>(DEFAULT_PATH_V2);
const remove = common.remove<Organization>(DEFAULT_PATH_V2);

export default { get_by_id, find, find_by, create, remove, update };
