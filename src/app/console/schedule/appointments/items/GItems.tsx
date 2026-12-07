import React, { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import { Flex } from 'components/grids/v5';
import { Search } from 'components/elements/v2';
import { WButton, WToggleButtonGroup } from 'components/forms/v3';
import { EmptyInfo, PageHeader } from 'components/titles/v3';
import { Area } from 'administrator/models/area.model';
import { Appointment } from 'app/models/appointments.model';

import { APPOINTMENTS_HEADER, EMPTY_APPOINTMENTS_MESSAGE, ROUTE } from '../../constants';
import { is_upcoming, sort_by_time } from '../../appointment.functions';
import { ScheduleData, use_schedule_data } from '../../use_schedule_data';
import { AppointmentList } from '../list/AppointmentList';
import { EditAppointmentDialog } from './EditAppointmentDialog';
import { NewAppointmentDialog } from './NewAppointmentDialog';

interface GItemsProps {
  area: Area;
}

type AppointmentFilter = 'upcoming' | 'all';

const FILTER_OPTIONS = [
  { value: 'upcoming', icon: 'Próximas' },
  { value: 'all', icon: 'Todas' },
];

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
  const [creating, set_creating] = useState(false);
  const [editing, set_editing] = useState<Appointment | null>(null);

  const items = useMemo(() => {
    const term = search.trim().toLowerCase();
    return data.appointments
    .filter((appointment) => filter === 'all' || is_upcoming(appointment))
    .filter((appointment) => !term || match_search(appointment, data, term))
    .sort(sort_by_time);
  }, [data, search, filter]);

  const on_back_click = () => {
    navigate(ROUTE.SCHEDULE);
  };

  const on_new_click = () => {
    set_creating(true);
  };

  const on_new_close = () => {
    set_creating(false);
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

  return (
    <Flex class_name="text-separator">
      <PageHeader config={APPOINTMENTS_HEADER}>
        <WButton variant="outlined" on_click={on_back_click} label="Volver al horario" />
        <WButton variant="contained" on_click={on_new_click} label="Nueva cita" />
      </PageHeader>
      <Flex.Buttoms>
        <WToggleButtonGroup value={filter} options={FILTER_OPTIONS} on_change={on_filter_change} />
        <Search on_search={set_search} />
      </Flex.Buttoms>
      <Flex.Item>
        {(items.length === 0) && <EmptyInfo description={EMPTY_APPOINTMENTS_MESSAGE} />}
        {(items.length > 0) && <AppointmentList items={items} data={data} on_select={on_edit} on_edit={on_edit} />}
      </Flex.Item>
      <NewAppointmentDialog area={area} open={creating} on_close={on_new_close} />
      <EditAppointmentDialog appointment={editing} on_close={on_edit_close} />
    </Flex>
  );
};

export { GItems };
