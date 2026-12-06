import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { v4 as uuid_v4 } from 'uuid';

import api from 'administrator/api/accounts/v3';
import setting_actions from 'store/actions/settings';
import { toast, storage } from 'generics/services/v4';
import { GENERIC } from 'generics/constants/generic.constants';
import { Account as AccountModel } from 'administrator/accounts/models/account.model';

const DEFAULT_ACCOUNT: AccountModel = {
  _id: uuid_v4(),
  email: 'generator@local',
  name: 'GENERATOR',
  image_id: null,
};

const Account = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (GENERIC.IS_SERVERLESS) {
      let stored_account: AccountModel | null = storage.load('account');
      if (!stored_account) {
        stored_account = DEFAULT_ACCOUNT;
        storage.save('account', stored_account);
      }
      dispatch(setting_actions.accounts.load({ loading: true, account: stored_account }));
      return;
    }

    const token = storage.load('token');
    if (!token) {
      dispatch(setting_actions.accounts.load({ loading: true, account: null }));
      return;
    }

    api.accounts.find_current({})
    .then(({ data }) => {
      dispatch(setting_actions.accounts.load({ loading: true, account: data }));
    })
    .catch(toast.api_danger);
  }, [dispatch]);

  return null;
};

export { Account };
