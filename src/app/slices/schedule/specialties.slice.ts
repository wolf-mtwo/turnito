import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { storage } from 'generics/services/v4';
import { Specialty } from 'app/models/specialties.model';

const STORAGE_KEY = 's_specialties';

const load_specialties = (): Specialty[] => {
  try {
    return storage.load(STORAGE_KEY) || [];
  } catch {
    return [];
  }
};

const save_specialties = (specialties: Specialty[]) => {
  storage.save(STORAGE_KEY, specialties);
  return specialties;
};

const initial_state: Specialty[] = load_specialties();

export const s_specialties_slice = createSlice({
  name: 's_specialties',
  initialState: initial_state,
  reducers: {
    load: () => load_specialties(),
    create: (state, { payload }: PayloadAction<Specialty>) => save_specialties([payload, ...state]),
    edit: (state, { payload }: PayloadAction<Specialty>) => save_specialties(
      state.map((item) => (item._id === payload._id ? { ...payload } : item)),
    ),
    remove: (state, { payload }: PayloadAction<Pick<Specialty, '_id'>>) => save_specialties(
      state.filter((item) => item._id !== payload._id),
    ),
  },
});

export const {
  load,
  create,
  edit,
  remove,
} = s_specialties_slice.actions;
export default s_specialties_slice.reducer;
