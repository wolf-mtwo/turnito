import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProductIn } from 'app/models/product-ins.model';

const initial_state: ProductIn[] = [];

const replace_item = (state: ProductIn[], data: ProductIn) => (
  state.map((item) => (item._id === data._id ? { ...data } : item))
);

export const sales_product_ins_slice = createSlice({
  name: 's_product_ins',
  initialState: initial_state,
  reducers: {
    query: (_state, { payload }: PayloadAction<ProductIn[]>) => [...payload],
    create: (state, { payload }: PayloadAction<ProductIn>) => [payload, ...state],
    increase: (state, { payload }: PayloadAction<ProductIn>) => replace_item(state, payload),
    edit: (state, { payload }: PayloadAction<ProductIn>) => replace_item(state, payload),
    remove: (state, { payload }: PayloadAction<Pick<ProductIn, '_id'>>) => (
      state.filter((item) => item._id !== payload._id)
    ),
  },
});

export const {
  query,
  create,
  increase,
  edit,
  remove,
} = sales_product_ins_slice.actions;
export default sales_product_ins_slice.reducer;
