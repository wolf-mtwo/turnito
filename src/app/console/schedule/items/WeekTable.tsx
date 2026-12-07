import React from 'react';

import { Appointment } from 'app/models/appointments.model';

import { appointments_in_slot } from '../appointment.functions';
import { TimeSlot, WeekDay, to_date_key } from '../schedule.functions';
import { ScheduleData } from '../use_schedule_data';
import { HexCell, HexEntry } from './HexCell';

interface WeekTableProps {
  week_days: WeekDay[];
  time_slots: TimeSlot[];
  gap: number;
  data: ScheduleData;
  on_cell_click: (day: WeekDay, slot: TimeSlot) => void;
}

// every second day is white so cells read as columns even on shifted rows
const get_day_class = (base: string, day: WeekDay, index: number) => [
  base,
  index % 2 ? 'white' : '',
  day.is_today ? 'today' : '',
].filter(Boolean).join(' ');

const is_past = (day: WeekDay, slot: TimeSlot, gap: number, now: Date) => {
  const today = to_date_key(now);
  if (day.date !== today) return day.date < today;
  return slot.key + gap <= (now.getHours() * 60) + now.getMinutes();
};

const build_tooltip = (day: WeekDay, slot: TimeSlot, appointments: Appointment[], data: ScheduleData) => [
  `${day.label} ${slot.label}`,
  ...appointments.map((appointment) => (
    `${data.client_map.get(appointment.client_id)?.name || '—'} – ${data.collaborator_map.get(appointment.collaborator_id)?.name || '—'} – ${data.service_map.get(appointment.service_id)?.name || '—'}`
  )),
].join('\n');

const WeekTable = ({ week_days, time_slots, gap, data, on_cell_click }: WeekTableProps) => {
  const now = new Date();

  const render_cell = (day: WeekDay, day_index: number, slot: TimeSlot) => {
    const appointments = appointments_in_slot(day.date, slot.key, gap, data.appointments);
    const entries: HexEntry[] = appointments.map((appointment) => ({
      status: appointment.status,
      client_name: data.client_map.get(appointment.client_id)?.name || '—',
      collaborator_name: data.collaborator_map.get(appointment.collaborator_id)?.name,
    }));
    const base_class = get_day_class('hex', day, day_index) + (is_past(day, slot, gap, now) ? ' past' : '');
    return (
      <HexCell
        key={day.key}
        day={day}
        slot={slot}
        class_name={base_class}
        entries={entries}
        tooltip={build_tooltip(day, slot, appointments, data)}
        on_click={on_cell_click}
      />
    );
  };

  return (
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
            {week_days.map((day, day_index) => render_cell(day, day_index, slot))}
          </div>
        </div>
      ))}
    </div>
  );
};

export { WeekTable };
