import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';

import { Flex } from 'components/grids/v5';
import { PageHeader } from 'components/titles/v3';
import { ScheduleSettings } from 'app/slices/schedule/settings.slice';

import { SCHEDULE_HEADER } from '../constants';
import { build_time_slots, build_week_days } from '../schedule.functions';
import { WeekTable } from './WeekTable';

import './WeekGrid.scss';

interface ScheduleState {
  s_settings: ScheduleSettings;
}

const select_settings = (state: ScheduleState) => state.s_settings;

const WeekGrid = () => {
  const s_settings = useSelector(select_settings);
  const { start_hour, gap, day_hours, work_days } = s_settings;

  // current and next week side by side in a single grid
  const week_days = useMemo(() => [
    ...build_week_days(work_days, 0),
    ...build_week_days(work_days, 1),
  ], [work_days]);
  const time_slots = useMemo(() => build_time_slots(start_hour, gap, day_hours), [start_hour, gap, day_hours]);

  return (
    <Flex class_name="text-separator">
      <PageHeader config={SCHEDULE_HEADER} />
      <Flex.Item>
        <div className="week-grid">
          <WeekTable week_days={week_days} time_slots={time_slots} />
        </div>
      </Flex.Item>
    </Flex>
  );
};

export { WeekGrid };
