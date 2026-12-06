import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { storage } from 'generics/services/v4';

export type ThemeMode = 'dark' | 'light' | 'system';

interface ThemeState {
  mode: ThemeMode;
}

const THEME_MODES: ThemeMode[] = ['dark', 'light', 'system'];

const load_mode = (): ThemeMode => {
  const mode = storage.load('theme-mode');
  return THEME_MODES.includes(mode) ? mode : 'dark';
};

const initialState: ThemeState = {
  mode: load_mode(),
};

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    set_theme_mode: (state, { payload }: PayloadAction<ThemeMode>) => {
      if (!payload) {
        throw new Error('payload is undefined');
      }
      storage.save('theme-mode', payload);
      state.mode = payload;
    },
  },
});

export const {
  set_theme_mode,
} = themeSlice.actions;
export default themeSlice.reducer;
