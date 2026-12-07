import React from 'react';

import { TimeSlot, WeekDay } from '../schedule.functions';

interface WeekTableProps {
  week_days: WeekDay[];
  time_slots: TimeSlot[];
}

// every second day is white so cells read as columns even on shifted rows
const get_day_class = (base: string, day: WeekDay, index: number) => [
  base,
  index % 2 ? 'white' : '',
  day.is_today ? 'today' : '',
].filter(Boolean).join(' ');

const WeekTable = ({ week_days, time_slots }: WeekTableProps) => (
  <div className="week-table">
    <div className="grid-header">
      <div className="time-label" />
      {week_days.map((day, day_index) => (
        <div key={day.key} className={get_day_class('day-label', day, day_index)}>{day.label}</div>
      ))}
    </div>
    {time_slots.map((slot, index) => (
      <div key={slot.key} className={index % 2 ? 'grid-row odd' : 'grid-row'}>
        <div className="time-label">{slot.label}</div>
        <div className="hex-cells">
          {week_days.map((day, day_index) => (
            <div key={day.key} className={get_day_class('hex', day, day_index)} title={`${day.label} ${slot.label}`} />
          ))}
        </div>
      </div>
    ))}
  </div>
);

export { WeekTable };
