import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { storage } from 'generics/services/v4';
import { Appointment } from 'app/models/appointments.model';

const STORAGE_KEY = 's_appointments';

const load_appointments = (): Appointment[] => {
  try {
    return storage.load(STORAGE_KEY) || [];
  } catch {
    return [];
  }
};

const save_appointments = (appointments: Appointment[]) => {
  storage.save(STORAGE_KEY, appointments);
  return appointments;
};

const initial_state: Appointment[] = load_appointments();

export const s_appointments_slice = createSlice({
  name: 's_appointments',
  initialState: initial_state,
  reducers: {
    load: () => load_appointments(),
    create: (state, { payload }: PayloadAction<Appointment>) => save_appointments([payload, ...state]),
    edit: (state, { payload }: PayloadAction<Appointment>) => save_appointments(
      state.map((item) => (item._id === payload._id ? { ...payload } : item)),
    ),
    remove: (state, { payload }: PayloadAction<Pick<Appointment, '_id'>>) => save_appointments(
      state.filter((item) => item._id !== payload._id),
    ),
  },
});

export const {
  load,
  create,
  edit,
  remove,
} = s_appointments_slice.actions;
export default s_appointments_slice.reducer;
