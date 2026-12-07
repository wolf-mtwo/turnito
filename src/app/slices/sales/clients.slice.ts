import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { storage } from 'generics/services/v4';
import { Client } from 'app/models/clients.model';

const STORAGE_KEY = 's_clients';

const load_clients = (): Client[] => {
  try {
    return storage.load(STORAGE_KEY) || [];
  } catch {
    return [];
  }
};

const save_clients = (clients: Client[]) => {
  storage.save(STORAGE_KEY, clients);
  return clients;
};

const initial_state: Client[] = load_clients();

export const sales_clients_slice = createSlice({
  name: 's_clients',
  initialState: initial_state,
  reducers: {
    load: () => load_clients(),
    create: (state, { payload }: PayloadAction<Client>) => save_clients([payload, ...state]),
    edit: (state, { payload }: PayloadAction<Client>) => save_clients(
      state.map((item) => (item._id === payload._id ? { ...payload } : item)),
    ),
    remove: (state, { payload }: PayloadAction<Pick<Client, '_id'>>) => save_clients(
      state.filter((item) => item._id !== payload._id),
    ),
  },
});

export const {
  load,
  create,
  edit,
  remove,
} = sales_clients_slice.actions;
export default sales_clients_slice.reducer;
