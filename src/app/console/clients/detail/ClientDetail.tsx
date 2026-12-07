import React, { useCallback, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Chip } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

import { Flex } from 'components/grids/v5';
import { WButton, WToggleButtonGroup } from 'components/forms/v3';
import { EmptyInfo, PageHeader } from 'components/titles/v3';
import { Area } from 'administrator/models/area.model';
import { Appointment } from 'app/models/appointments.model';
import { is_upcoming, sort_by_time, format_date, format_time_range } from 'app/console/schedule/appointment.functions';
import { use_schedule_data } from 'app/console/schedule/use_schedule_data';
import { AppointmentList } from 'app/console/schedule/appointments/list/AppointmentList';
import { NewAppointmentDialog } from 'app/console/schedule/appointments/items/NewAppointmentDialog';
import { EditAppointmentDialog } from 'app/console/schedule/appointments/items/EditAppointmentDialog';
import { CURRENCY } from 'app/console/services/constants';

import { ROUTE } from '../constants';
import { EditClientDialog } from '../items/EditClientDialog';
import { STATUS_CHIP } from '../list/ClientListItem';

import './ClientDetail.scss';

interface ClientDetailProps {
  area: Area;
}

type HistoryFilter = 'upcoming' | 'past' | 'all';

const FILTER_OPTIONS = [
  { value: 'upcoming', icon: 'Próximas' },
  { value: 'past', icon: 'Pasadas' },
  { value: 'all', icon: 'Todas' },
];

const EMPTY_HISTORY_MESSAGE = 'El cliente no tiene citas';
const NOT_FOUND_MESSAGE = 'Cliente no encontrado';

const newest_first = (a: Appointment, b: Appointment) => sort_by_time(b, a);

const ClientDetail = ({ area }: ClientDetailProps) => {
  const { _id } = useParams();
  const navigate = useNavigate();
  const data = use_schedule_data(area?._id);
  const client = data.client_map.get(_id || '');
  const [filter, set_filter] = useState<HistoryFilter>('all');
  const [editing_client, set_editing_client] = useState(false);
  const [creating, set_creating] = useState(false);
  const [editing, set_editing] = useState<Appointment | null>(null);

  const history = useMemo(() => (
    data.appointments.filter((appointment) => appointment.client_id === _id)
  ), [data.appointments, _id]);

  const items = useMemo(() => {
    if (filter === 'upcoming') return history.filter((item) => is_upcoming(item)).sort(sort_by_time);
    if (filter === 'past') return history.filter((item) => !is_upcoming(item)).sort(newest_first);
    return [...history].sort(newest_first);
  }, [history, filter]);

  const summary = useMemo(() => {
    const completed = history.filter((item) => item.status === 'completed');
    const next = history.filter((item) => is_upcoming(item)).sort(sort_by_time)[0];
    const spent = completed.reduce((total, item) => total + (data.service_map.get(item.service_id)?.price || 0), 0);
    return {
      total: history.length,
      completed: completed.length,
      missed: history.filter((item) => item.status === 'cancelled' || item.status === 'no_show').length,
      next: next ? `${format_date(next.date)} ${format_time_range(next)}` : '—',
      spent: `${CURRENCY} ${spent.toLocaleString('es-BO')}`,
    };
  }, [history, data.service_map]);

  const on_back_click = () => {
    navigate(ROUTE.LIST);
  };

  const on_edit_client_click = () => {
    set_editing_client(true);
  };

  const on_edit_client_close = () => {
    set_editing_client(false);
  };

  const on_new_click = () => {
    set_creating(true);
  };

  const on_new_close = () => {
    set_creating(false);
  };

  const on_filter_change = (value: string) => {
    set_filter(value as HistoryFilter);
  };

  const on_edit = useCallback((item: Appointment) => {
    set_editing(item);
  }, []);

  const on_edit_close = () => {
    set_editing(null);
  };

  if (!client) {
    return (
      <Flex class_name="text-separator">
        <PageHeader config={{ title: 'cliente' }}>
          <WButton variant="outlined" on_click={on_back_click} label="Volver" />
        </PageHeader>
        <EmptyInfo description={NOT_FOUND_MESSAGE} />
      </Flex>
    );
  }

  const status_chip = STATUS_CHIP[client.status || 'enabled'];

  return (
    <Flex class_name="text-separator client-detail">
      <PageHeader config={{ title: client.name }}>
        <WButton variant="outlined" on_click={on_back_click} label="Volver" />
        <WButton variant="outlined" on_click={on_edit_client_click} label="Editar" />
        <WButton variant="contained" on_click={on_new_click} label="Nueva cita" />
      </PageHeader>
      <div className="client-info">
        {client.featured && <span className="featured" title="Destacado"><StarIcon /></span>}
        <Chip size="small" label={status_chip.label} color={status_chip.color} />
        {client.phone && <span className="contact">{client.phone}</span>}
        {client.email && <span className="contact">{client.email}</span>}
      </div>
      <div className="client-summary">
        <div className="summary-item">
          <span className="summary-label">Citas</span>
          <span className="summary-value">{summary.total}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Completadas</span>
          <span className="summary-value">{summary.completed}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Canceladas / no asistió</span>
          <span className="summary-value">{summary.missed}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Próxima cita</span>
          <span className="summary-value">{summary.next}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Total gastado</span>
          <span className="summary-value">{summary.spent}</span>
        </div>
      </div>
      <div className="client-history-filter">
        <WToggleButtonGroup value={filter} options={FILTER_OPTIONS} on_change={on_filter_change} />
      </div>
      <Flex.Item>
        {(items.length === 0) && <EmptyInfo description={EMPTY_HISTORY_MESSAGE} />}
        {(items.length > 0) && (
          <AppointmentList items={items} data={data} hide_columns={['client']} on_select={on_edit} on_edit={on_edit} />
        )}
      </Flex.Item>
      <EditClientDialog client={editing_client ? client : null} on_close={on_edit_client_close} on_removed={on_back_click} />
      <NewAppointmentDialog area={area} open={creating} initial={{ client_id: client._id }} on_close={on_new_close} />
      <EditAppointmentDialog appointment={editing} on_close={on_edit_close} />
    </Flex>
  );
};

export { ClientDetail };
