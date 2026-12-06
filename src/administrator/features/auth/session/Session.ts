import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuid_v4 } from 'uuid';

import global_api from 'administrator/api/globals/v3';
import settings_api from 'administrator/api/settings/v1';
import global_actions from 'store/actions/globals/v3';
import { set_account_settings, set_local_settings } from 'store/slices/global/settings.slice';
import { toast, storage } from 'generics/services/v4';
import { Area } from 'administrator/models/area.model';

import { GENERIC } from 'generics/constants/generic.constants';
import { data } from 'react-router';

const DEFAULT_AREA: Area = {
  _id: uuid_v4(),
  name: 'GENERATOR',
  description: 'something',
  image_id: null,
  enabled: true,
  group_id: '',
};

const Session = () => {
  const dispatch = useDispatch();
  const { account } = useSelector((state: any) => state.auth);

  const load_account_settings = useCallback((tmp_area: Area) => {
    if (!tmp_area) {
      throw new Error('tmp_area is undefined');
    }
    settings_api.account_settings.get_by_id(tmp_area._id)
    .then(({ data }) => {
      dispatch(set_account_settings(data));
    })
    .catch(toast.api_danger);
  }, [dispatch]);

  const load_local_settings = useCallback((tmp_area: Area) => {
    if (!tmp_area) {
      throw new Error('tmp_area is undefined');
    }
    settings_api.local_settings.get_by_id(tmp_area._id)
    .then(({ data }) => {
      dispatch(set_local_settings(data));
    })
    .catch(toast.api_danger);
  }, [dispatch]);

  useEffect(() => {
    if (!account) return;

    if (!GENERIC.IS_SERVERLESS) {
      global_api.areas.find({})
      .then(({ data }) => {
        const stored_area = storage.load('area');
        let tmp_area = data[0];
        if (stored_area) {
          tmp_area = data.find((item) => item._id === stored_area._id) || tmp_area;
        }
        dispatch(global_actions.areas.set(data));
        if (!tmp_area) return;

        load_account_settings(tmp_area);
        load_local_settings(tmp_area);
        
        dispatch(global_actions.apps.set_area(tmp_area));
      })
      .catch(toast.api_danger);
    } else {
      let stored_area = storage.load('area');      
      if (!stored_area) {
        stored_area = DEFAULT_AREA;
      }
      dispatch(global_actions.apps.set_area(stored_area));
    }

  }, [dispatch, load_account_settings, load_local_settings, account]);

  return null;
};

export { Session };
