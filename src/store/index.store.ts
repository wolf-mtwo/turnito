import { configureStore, combineSlices, ReducersMapObject } from '@reduxjs/toolkit';

import apps from './reducers/globals/v3/apps.reducers';
import areas from './reducers/globals/v3/areas.reducers';
import auth from './reducers/globals/v3/auth.reducers';
import organizations from './reducers/settings/organizations.reducers';

import drawer from './slices/global/drawer.slice';
import grid from './slices/global/grid.slice';
import loading from './slices/global/loading.slice';
import menu from './slices/global/menu.slice';
import settings from './slices/global/settings.slice';
import theme from './slices/global/theme.slice';

import { app_slices } from 'app/slices/index.slice';

// legacy switch reducers type their actions as { type, data }, not UnknownAction
const legacy_reducers = {
  apps,
  areas,
  auth,
  organizations,
} as unknown as ReducersMapObject;

const global_slices = {
  settings,
  loading,

  drawer,
  menu,
  grid,
  theme,
};

const reducer = combineSlices(legacy_reducers, global_slices, ...app_slices);

const store = configureStore({ reducer });

export { store, reducer };
