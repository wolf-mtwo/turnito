import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { GENERIC } from 'generics/constants';

export interface MenuOption {
  key: string;
  label: string;
  uri: string;
  variant?: 'text' | 'outlined' | 'contained';
}

interface MenuState {
  subtitle_options: MenuOption[];
  helper_options: MenuOption[];
  session_option: MenuOption[];
  main_option: MenuOption[];
  administration_option: MenuOption[];
  selected: MenuOption | null;
}

const HOME_OPTION: MenuOption = { key: 'schedule', label: 'Horario', uri: GENERIC.APP_BASE_URL };

const initialState: MenuState = {
  subtitle_options: [],
  helper_options: [],
  session_option: [],
  main_option: [HOME_OPTION],
  administration_option: [
    { key: 'setting', label: 'Ajustes', uri: '/settings/business' },
    // { key: 'setting', label: 'Administración', uri: '/organizations/detail' },
  ],
  selected: null,
};

export const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    set_subtitle_options: (state, { payload }: PayloadAction<MenuOption[]>) => {
      state.subtitle_options = payload;
    },
    set_helper_options: (state, { payload }: PayloadAction<MenuOption[]>) => {
      state.helper_options = payload;
    },
    set_session_option: (state, { payload }: PayloadAction<MenuOption[]>) => {
      state.session_option = payload;
    },
    set_main_option: (state, { payload }: PayloadAction<MenuOption[]>) => {
      state.main_option = payload;
    },
    set_administration_option: (state, { payload }: PayloadAction<MenuOption[]>) => {
      state.administration_option = payload;
    },
    set_selected: (state, { payload }: PayloadAction<MenuOption | null>) => {
      state.selected = payload;
    },
  },
});

export const {
  set_subtitle_options,
  set_helper_options,
  set_session_option,
  set_main_option,
  set_administration_option,
  set_selected,
} = menuSlice.actions;
export default menuSlice.reducer;
