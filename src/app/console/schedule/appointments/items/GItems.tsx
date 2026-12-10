import React, { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import { Flex } from 'components/grids/v5';
import { Search } from 'components/elements/v2';
import { WButton, WToggleButtonGroup } from 'components/forms/v3';
import { EmptyInfo, PageHeader } from 'components/titles/v3';
import { Area } from 'administrator/models/area.model';
import { Appointment } from 'app/models/appointments.model';

import { APPOINTMENTS_HEADER, DAY_NAMES, EMPTY_APPOINTMENTS_MESSAGE, ROUTE } from '../../constants';
import { format_date, format_price, is_from_today, sort_by_time, summarize_appointments } from '../../appointment.functions';
import { from_date_key, to_date_key } from '../../schedule.functions';
import { ScheduleData, use_schedule_data } from '../../use_schedule_data';
import { AppointmentList } from '../list/AppointmentList';
import { AppointmentSummary } from '../summary/AppointmentSummary';
import { EditAppointmentDialog } from './EditAppointmentDialog';

import './GItems.scss';

interface GItemsProps {
  area: Area;
}

type AppointmentFilter = 'upcoming' | 'all';

const FILTER_OPTIONS = [
  { value: 'upcoming', icon: 'Próximas' },
  { value: 'all', icon: 'Todas' },
];

interface AppointmentDay {
  date: string;
  items: Appointment[];
}

// items come sorted by time, so each day keeps its order
const group_by_day = (items: Appointment[]): AppointmentDay[] => items.reduce((days: AppointmentDay[], item) => {
  const last = days[days.length - 1];
  if (last && last.date === item.date) {
    last.items.push(item);
    return days;
  }
  return [...days, { date: item.date, items: [item] }];
}, []);

const format_day_title = (date: string) => {
  const label = `${DAY_NAMES[from_date_key(date).getDay()]} ${format_date(date)}`;
  return date === to_date_key(new Date()) ? `Hoy · ${label}` : label;
};

const format_day_totals = (items: Appointment[]) => {
  const totals = summarize_appointments(items);
  const count = `${totals.total} ${totals.total === 1 ? 'cita' : 'citas'}`;
  return totals.paid ? `${count} · ${format_price(totals.collected)}` : count;
};

const match_search = (appointment: Appointment, data: ScheduleData, term: string) => (
  [
    data.client_map.get(appointment.client_id)?.name,
    data.collaborator_map.get(appointment.collaborator_id)?.name,
    data.service_map.get(appointment.service_id)?.name,
  ].some((value) => value?.toLowerCase().includes(term))
);

const GItems = ({ area }: GItemsProps) => {
  const navigate = useNavigate();
  const data = use_schedule_data(area._id);
  const [search, set_search] = useState('');
  const [filter, set_filter] = useState<AppointmentFilter>('upcoming');
  const [editing, set_editing] = useState<Appointment | null>(null);

  const items = useMemo(() => {
    const term = search.trim().toLowerCase();
    return data.appointments
    .filter((appointment) => filter === 'all' || is_from_today(appointment))
    .filter((appointment) => !term || match_search(appointment, data, term))
    .sort(sort_by_time);
  }, [data, search, filter]);

  const days = useMemo(() => group_by_day(items), [items]);

  const summary = useMemo(() => {
    const totals = summarize_appointments(items);
    return [
      { label: 'Citas', value: totals.total },
      { label: 'Completadas', value: totals.completed },
      { label: 'Pagadas', value: totals.paid },
      { label: 'Total cobrado', value: format_price(totals.collected) },
      { label: 'Descuentos', value: format_price(totals.discount) },
    ];
  }, [items]);

  const on_back_click = () => {
    navigate(ROUTE.SCHEDULE);
  };

  const on_filter_change = (value: string) => {
    set_filter(value as AppointmentFilter);
  };

  const on_edit = useCallback((item: Appointment) => {
    set_editing(item);
  }, []);

  const on_edit_close = () => {
    set_editing(null);
  };

  const render_day = (day: AppointmentDay) => (
    <div key={day.date} className="appointment-day">
      <div className="appointment-day-header">
        <span className="appointment-day-title">{format_day_title(day.date)}</span>
        <span className="appointment-day-totals">{format_day_totals(day.items)}</span>
      </div>
      <AppointmentList items={day.items} data={data} hide_columns={['date']} on_select={on_edit} on_edit={on_edit} />
    </div>
  );

  return (
    <Flex class_name="text-separator appointments-page">
      <PageHeader config={APPOINTMENTS_HEADER}>
        <WButton variant="outlined" on_click={on_back_click} label="Volver al horario" />
      </PageHeader>
      <Flex.Buttoms>
        <WToggleButtonGroup value={filter} options={FILTER_OPTIONS} on_change={on_filter_change} />
        <Search on_search={set_search} />
      </Flex.Buttoms>
      {(items.length > 0) && <AppointmentSummary entries={summary} />}
      <Flex.Item>
        {(items.length === 0) && <EmptyInfo description={EMPTY_APPOINTMENTS_MESSAGE} />}
        {days.map(render_day)}
      </Flex.Item>
      <EditAppointmentDialog appointment={editing} on_close={on_edit_close} />
    </Flex>
  );
};

export { GItems };
