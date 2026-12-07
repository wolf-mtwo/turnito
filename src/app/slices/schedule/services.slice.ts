import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { storage } from 'generics/services/v4';
import { Service } from 'app/models/services.model';

const STORAGE_KEY = 's_services';

const load_services = (): Service[] => {
  try {
    return storage.load(STORAGE_KEY) || [];
  } catch {
    return [];
  }
};

const save_services = (services: Service[]) => {
  storage.save(STORAGE_KEY, services);
  return services;
};

const initial_state: Service[] = load_services();

export const s_services_slice = createSlice({
  name: 's_services',
  initialState: initial_state,
  reducers: {
    load: () => load_services(),
    create: (state, { payload }: PayloadAction<Service>) => save_services([payload, ...state]),
    edit: (state, { payload }: PayloadAction<Service>) => save_services(
      state.map((item) => (item._id === payload._id ? { ...payload } : item)),
    ),
    remove: (state, { payload }: PayloadAction<Pick<Service, '_id'>>) => save_services(
      state.filter((item) => item._id !== payload._id),
    ),
  },
});

export const {
  load,
  create,
  edit,
  remove,
} = s_services_slice.actions;
export default s_services_slice.reducer;
