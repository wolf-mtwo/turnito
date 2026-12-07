import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { storage } from 'generics/services/v4';

const STORAGE_KEY = 's_settings';

// 0 = sunday ... 6 = saturday (same as Date.getDay)
interface ScheduleSettings {
  start_hour: string;
  gap: number;
  day_hours: number;
  work_days: number[];
}

const DEFAULT_SCHEDULE_SETTINGS: ScheduleSettings = {
  start_hour: '08:00',
  gap: 30,
  day_hours: 10,
  work_days: [1, 2, 3, 4, 5],
};

const load_settings = (): ScheduleSettings => {
  try {
    return { ...DEFAULT_SCHEDULE_SETTINGS, ...(storage.load(STORAGE_KEY) || {}) };
  } catch {
    return DEFAULT_SCHEDULE_SETTINGS;
  }
};

const save_settings = (settings: ScheduleSettings) => {
  storage.save(STORAGE_KEY, settings);
  return settings;
};

const initial_state: ScheduleSettings = load_settings();

export const s_settings_slice = createSlice({
  name: 's_settings',
  initialState: initial_state,
  reducers: {
    load: () => load_settings(),
    update: (_state, { payload }: PayloadAction<ScheduleSettings>) => save_settings({ ...payload }),
  },
});

export const { load, update } = s_settings_slice.actions;
export { DEFAULT_SCHEDULE_SETTINGS };
export type { ScheduleSettings };
export default s_settings_slice.reducer;
