import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SalesAppState {
  search: string;
}

const initial_state: SalesAppState = {
  search: '',
};

export const sales_app_slice = createSlice({
  name: 's_app',
  initialState: initial_state,
  reducers: {
    set_store_search: (state, { payload }: PayloadAction<string>) => {
      state.search = payload;
    },
  },
});

export const { set_store_search } = sales_app_slice.actions;
export default sales_app_slice.reducer;
