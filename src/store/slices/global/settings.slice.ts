import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { Setting } from 'administrator/settings/models/setting.model';
import { LocalSetting } from 'app/models/local_setting.model';

interface SettingsState {
  account_settings: Setting | null;
  local_settings: LocalSetting | null;
}

const initialState: SettingsState = {
  account_settings: null,
  local_settings: null,
};

export const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    set_account_settings: (state, { payload }: PayloadAction<Setting>) => {
      state.account_settings = payload;
    },
    clear_account_settings: (state) => {
      state.account_settings = null;
    },
    set_local_settings: (state, { payload }: PayloadAction<LocalSetting>) => {
      state.local_settings = payload;
    },
    clear_local_settings: (state) => {
      state.local_settings = null;
    },
  },
});

export const {
  set_account_settings,
  clear_account_settings,
  set_local_settings,
  clear_local_settings,
} = settingsSlice.actions;
export default settingsSlice.reducer;
