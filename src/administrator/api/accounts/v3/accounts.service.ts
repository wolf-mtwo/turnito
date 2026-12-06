import { AxiosPromise } from 'axios';
import { BASE_PATH, GENERIC } from 'generics/constants';
import { common } from 'generics/services/v4';
import { Account } from 'administrator/accounts/models/account.model';

const PATH_V1 = `${BASE_PATH.ACCOUNTS}/v1/accounts`;
const PATH_P1 = `${BASE_PATH.ACCOUNTS}/p1/accounts`;
const PATH_SESSION = `${BASE_PATH.ACCOUNTS}/v1/session`;

const get_by_id = common.get_by_id<Account>(PATH_V1);
const find = common.find<Account>(PATH_V1);
const find_user = common.find<Account>(`${PATH_V1}/find`);
// `session/:app` responds with a single account, not a list, despite reusing the `find` (GET + query params) factory.
const find_current = common.find(`${PATH_SESSION}/${GENERIC.APP_CODE}`) as unknown as (params: Record<string, any>) => AxiosPromise<Account>;
const find_by = common.find_by<Account>(PATH_V1);
const create = common.create<Account>(PATH_P1);
const update = common.update<Account>(PATH_V1);
const remove = common.remove<Account>(PATH_V1);

const change_password = (current_password: string, new_password: string): AxiosPromise<{ _id: string }> => {
  if (!current_password) {
    throw new Error('current_password is undefined');
  }
  if (!new_password) {
    throw new Error('new_password is undefined');
  }

  return common.get_session().put(`${PATH_V1}/current/password`, { current_password, new_password });
};

export default { get_by_id, find, find_user, find_current, find_by, create, update, remove, change_password };
