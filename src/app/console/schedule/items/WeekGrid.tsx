import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import { Flex } from 'components/grids/v5';
import { NavigationHeader } from 'components/titles/v3';
import { WButton } from 'components/forms/v3';
import { Area } from 'administrator/models/area.model';
import { Appointment } from 'app/models/appointments.model';

import { ALL_DAYS, ROUTE, SCHEDULE_HEADER } from '../constants';
import { appointments_in_slot, sort_by_time } from '../appointment.functions';
import { TimeSlot, WeekDay, build_time_slots, build_week_days, format_minutes, format_range } from '../schedule.functions';
import { use_schedule_data } from '../use_schedule_data';
import { AppointmentInitial, NewAppointmentDialog } from '../appointments/items/NewAppointmentDialog';
import { EditAppointmentDialog } from '../appointments/items/EditAppointmentDialog';
import { SlotAppointmentsDialog } from './SlotAppointmentsDialog';
import { WeekTable } from './WeekTable';

import './WeekGrid.scss';

interface WeekGridProps {
  area: Area;
}

interface SelectedSlot {
  day: WeekDay;
  slot: TimeSlot;
}

const build_slot_label = (day: WeekDay, slot: TimeSlot) => `${day.label} ${format_minutes(slot.key)}`;

const WeekGrid = ({ area }: WeekGridProps) => {
  const navigate = useNavigate();
  const data = use_schedule_data(area?._id);
  const { start_hour, gap, day_hours, work_days } = data.s_settings;
  // 0 = current week, the grid always shows this week and the next one
  const [week_offset, set_week_offset] = useState(0);
  const [new_initial, set_new_initial] = useState<AppointmentInitial | null>(null);
  // set when the new cita comes from a hexagon, hides date, time and status
  const [new_slot_label, set_new_slot_label] = useState<string | undefined>(undefined);
  const [selected_slot, set_selected_slot] = useState<SelectedSlot | null>(null);
  const [editing, set_editing] = useState<Appointment | null>(null);

  const week_days = useMemo(() => [
    ...build_week_days(work_days, week_offset),
    ...build_week_days(work_days, week_offset + 1),
  ], [work_days, week_offset]);
  const time_slots = useMemo(() => build_time_slots(start_hour, gap, day_hours), [start_hour, gap, day_hours]);

  const range = useMemo(() => format_range(week_days.length ? week_days : [
    ...build_week_days(ALL_DAYS, week_offset),
    ...build_week_days(ALL_DAYS, week_offset + 1),
  ]), [week_days, week_offset]);

  const slot_appointments = useMemo(() => (
    selected_slot ? appointments_in_slot(selected_slot.day.date, selected_slot.slot.key, gap, data.appointments).sort(sort_by_time) : []
  ), [selected_slot, gap, data.appointments]);

  const on_previous_click = () => {
    set_week_offset(week_offset - 1);
  };

  const on_next_click = () => {
    set_week_offset(week_offset + 1);
  };

  const on_view_appointments_click = () => {
    navigate(ROUTE.APPOINTMENTS);
  };

  const on_new_appointment_click = () => {
    set_new_slot_label(undefined);
    set_new_initial({});
  };

  const on_new_close = () => {
    set_new_initial(null);
  };

  const open_new_in_slot = (day: WeekDay, slot: TimeSlot) => {
    set_new_slot_label(build_slot_label(day, slot));
    set_new_initial({ date: day.date, start: slot.key });
  };

  const on_cell_click = (day: WeekDay, slot: TimeSlot) => {
    if (appointments_in_slot(day.date, slot.key, gap, data.appointments).length > 0) {
      set_selected_slot({ day, slot });
      return;
    }
    open_new_in_slot(day, slot);
  };

  const on_slot_close = () => {
    set_selected_slot(null);
  };

  const on_slot_new = () => {
    if (selected_slot) {
      open_new_in_slot(selected_slot.day, selected_slot.slot);
    }
    set_selected_slot(null);
  };

  const on_slot_select = (appointment: Appointment) => {
    set_selected_slot(null);
    set_editing(appointment);
  };

  const on_edit_close = () => {
    set_editing(null);
  };

  const slot_label = selected_slot ? build_slot_label(selected_slot.day, selected_slot.slot) : '';

  return (
    <Flex class_name="text-separator">
      <NavigationHeader
        config={{ title: SCHEDULE_HEADER.title, subtitle: range }}
        previous_label="Semana anterior"
        next_label="Semana siguiente"
        on_previous={on_previous_click}
        on_next={on_next_click}
      >
        <WButton variant="outlined" on_click={on_view_appointments_click} label="Ver citas" />
        <WButton variant="contained" on_click={on_new_appointment_click} label="Nueva cita" />
      </NavigationHeader>
      <Flex.Item>
        <div className="week-grid">
          <WeekTable week_days={week_days} time_slots={time_slots} gap={gap} data={data} on_cell_click={on_cell_click} />
        </div>
      </Flex.Item>
      {area && <NewAppointmentDialog area={area} open={!!new_initial} initial={new_initial || undefined} slot_label={new_slot_label} on_close={on_new_close} />}
      <SlotAppointmentsDialog
        open={!!selected_slot}
        label={slot_label}
        appointments={slot_appointments}
        data={data}
        on_select={on_slot_select}
        on_new={on_slot_new}
        on_close={on_slot_close}
      />
      <EditAppointmentDialog appointment={editing} on_close={on_edit_close} />
    </Flex>
  );
};

export { WeekGrid };
