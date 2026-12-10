import React, { ReactNode } from 'react';
import { Button, Chip, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

import { Appointment } from 'app/models/appointments.model';

import { STATUS_CHIP, format_date, format_payment, format_price, format_time_range, is_paid } from '../../appointment.functions';
import { format_minutes, to_date_key } from '../../schedule.functions';
import { ScheduleData } from '../../use_schedule_data';
import type { AppointmentColumn } from './AppointmentList';

import './AppointmentListItem.scss';

interface AppointmentListItemProps {
  item: Appointment;
  data: ScheduleData;
  columns: AppointmentColumn[];
  on_select: (item: Appointment) => void;
  on_edit: (item: Appointment) => void;
  on_complete?: (item: Appointment) => void;
  on_pay?: (item: Appointment) => void;
}

const EMPTY = '—';

// wa.me only accepts digits, including the country code
const build_whatsapp_url = (phone: string, start: number) => {
  const message = `Hola, no te olvides de tu cita a las ${format_minutes(start)}`;
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
};

const AppointmentListItem = ({ item, data, columns, on_select, on_edit, on_complete, on_pay }: AppointmentListItemProps) => {
  const status_chip = STATUS_CHIP[item.status] || STATUS_CHIP.booked;

  const on_click = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    on_select(item);
  };

  const on_edit_click = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    on_edit(item);
  };

  const on_complete_click = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    on_complete?.(item);
  };

  const on_pay_click = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    on_pay?.(item);
  };

  const can_complete = !!on_complete && item.status !== 'completed' && item.status !== 'cancelled';

  const collaborator_name = data.collaborator_map.get(item.collaborator_id)?.name || EMPTY;
  const service_name = data.service_map.get(item.service_id)?.name || EMPTY;
  // when the service column is hidden, show it as the collaborator subtitle
  const show_service_under = !columns.includes('service');

  const client_phone = data.client_map.get(item.client_id)?.phone?.replace(/\D/g, '') || '';

  const on_notify_click = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    window.open(build_whatsapp_url(client_phone, item.start), '_blank', 'noopener,noreferrer');
  };

  const is_today = item.date === to_date_key(new Date());
  const paid = is_paid(item);

  const cells: Record<AppointmentColumn, ReactNode> = {
    date: (
      <span key="date" className="date">
        {is_today ? <Chip size="small" className="today-chip" label={format_date(item.date)} /> : format_date(item.date)}
      </span>
    ),
    time: <span key="time" className="time">{format_time_range(item)}</span>,
    client: <span key="client" className="client">{data.client_map.get(item.client_id)?.name || EMPTY}</span>,
    collaborator: show_service_under ? (
      <span key="collaborator" className="collaborator with-service">
        <span className="title">{collaborator_name}</span>
        <span className="subtitle">{service_name}</span>
      </span>
    ) : <span key="collaborator" className="collaborator">{collaborator_name}</span>,
    service: <span key="service" className="service">{service_name}</span>,
    payment: <span key="payment" className={paid ? 'payment paid' : 'payment'}>{format_payment(item) || EMPTY}</span>,
    status: (
      <span key="status" className="status">
        <Chip size="small" className={`status-chip status-${item.status}`} label={status_chip.label} color={status_chip.color} />
      </span>
    ),
    actions: on_pay ? (
      <span key="actions" className="actions">
        <Button
          size="small"
          variant={paid ? 'outlined' : 'contained'}
          title={paid ? format_payment(item) : 'Registrar pago'}
          onClick={on_pay_click}
        >
          {paid ? format_price(item.paid_price as number) : 'Pagar'}
        </Button>
      </span>
    ) : (
      <span key="actions" className="actions">
        <IconButton size="small" aria-label="Editar" onClick={on_edit_click}>
          <EditIcon />
        </IconButton>
        {can_complete && (
          <IconButton size="small" aria-label="Completar" title="Completar" onClick={on_complete_click}>
            <CheckCircleIcon />
          </IconButton>
        )}
        <IconButton
          size="small"
          aria-label="Notificar por WhatsApp"
          title={client_phone ? 'Notificar por WhatsApp' : 'El cliente no tiene teléfono'}
          disabled={!client_phone}
          onClick={on_notify_click}
        >
          <WhatsAppIcon />
        </IconButton>
      </span>
    ),
  };

  return (
    <div className="list-item appointment-list-item" onClick={on_click}>
      {columns.map((column) => cells[column])}
    </div>
  );
};

export { AppointmentListItem };
