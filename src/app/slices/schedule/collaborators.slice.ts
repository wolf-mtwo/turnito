import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { storage } from 'generics/services/v4';
import { Collaborator } from 'app/models/collaborators.model';

const STORAGE_KEY = 's_collaborators';

const load_collaborators = (): Collaborator[] => {
  try {
    return storage.load(STORAGE_KEY) || [];
  } catch {
    return [];
  }
};

const save_collaborators = (collaborators: Collaborator[]) => {
  storage.save(STORAGE_KEY, collaborators);
  return collaborators;
};

const initial_state: Collaborator[] = load_collaborators();

export const s_collaborators_slice = createSlice({
  name: 's_collaborators',
  initialState: initial_state,
  reducers: {
    load: () => load_collaborators(),
    create: (state, { payload }: PayloadAction<Collaborator>) => save_collaborators([payload, ...state]),
    edit: (state, { payload }: PayloadAction<Collaborator>) => save_collaborators(
      state.map((item) => (item._id === payload._id ? { ...payload } : item)),
    ),
    remove: (state, { payload }: PayloadAction<Pick<Collaborator, '_id'>>) => save_collaborators(
      state.filter((item) => item._id !== payload._id),
    ),
  },
});

export const {
  load,
  create,
  edit,
  remove,
} = s_collaborators_slice.actions;
export default s_collaborators_slice.reducer;
