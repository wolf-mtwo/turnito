import { useSelector } from 'react-redux';
import { Route, Routes } from 'react-router';

import { Settings } from './Settings';

import { SettingBusiness } from './setting/SettingBusiness';
import { SettingSchedule } from './setting/SettingSchedule';
import { Area } from 'administrator/models/area.model';
import { NotFound } from 'administrator/not-found/NotFound';

const SettingRoutes = () => {
  const { area } = useSelector((state: any): { area: Area | null } => state.apps);

  return (
    <Routes>
      <Route path="/settings" element={<Settings area={area as Area} />}>
        <Route path="business" element={<SettingBusiness />} />
        <Route path="schedule" element={<SettingSchedule />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export { SettingRoutes };
