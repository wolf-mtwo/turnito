import React, { CSSProperties } from 'react';

import { Flex } from 'components/grids/v5';
import { Appointment } from 'app/models/appointments.model';

import { ScheduleData } from '../../use_schedule_data';
import { AppointmentListItem } from './AppointmentListItem';

import './AppointmentList.scss';

type AppointmentColumn = 'date' | 'time' | 'client' | 'collaborator' | 'service' | 'payment' | 'status' | 'actions';

interface AppointmentListProps {
  items?: Appointment[];
  data: ScheduleData;
  hide_columns?: AppointmentColumn[];
  on_select: (item: Appointment) => void;
  on_edit: (item: Appointment) => void;
  on_complete?: (item: Appointment) => void;
  // when given, the actions column only shows the pay button
  on_pay?: (item: Appointment) => void;
}

const COLUMNS: { key: AppointmentColumn; label: string; width: string }[] = [
  { key: 'date', label: 'Fecha', width: '100px' },
  { key: 'time', label: 'Hora', width: '110px' },
  { key: 'client', label: 'Cliente', width: 'minmax(120px, 1.5fr)' },
  { key: 'collaborator', label: 'Colaborador', width: 'minmax(120px, 1.5fr)' },
  { key: 'service', label: 'Servicio', width: 'minmax(120px, 1.5fr)' },
  { key: 'payment', label: 'Pago', width: '130px' },
  { key: 'status', label: 'Estado', width: '120px' },
  { key: 'actions', label: 'Acciones', width: '96px' },
];

const actions_width = (has_complete: boolean, has_pay: boolean) => {
  if (has_pay) return '108px';
  return has_complete ? '132px' : '96px';
};

const AppointmentList = ({ items = [], data, hide_columns = [], on_select, on_edit, on_complete, on_pay }: AppointmentListProps) => {
  const columns = COLUMNS
    .filter((column) => !hide_columns.includes(column.key))
    .map((column) => (column.key === 'actions' ? { ...column, width: actions_width(!!on_complete, !!on_pay) } : column));
  const style = { '--appointment-columns': columns.map((column) => column.width).join(' ') } as CSSProperties;

  const render_item = (appointment: Appointment) => (
    <AppointmentListItem
      key={appointment._id}
      item={appointment}
      data={data}
      columns={columns.map((column) => column.key)}
      on_select={on_select}
      on_edit={on_edit}
      on_complete={on_complete}
      on_pay={on_pay}
    />
  );

  return (
    <Flex.Item>
      <div className="appointment-list" style={style}>
        <div className="appointment-list-header">
          {columns.map((column) => <span key={column.key}>{column.label}</span>)}
        </div>
        {items.map(render_item)}
      </div>
    </Flex.Item>
  );
};

export { AppointmentList };
export type { AppointmentColumn };
