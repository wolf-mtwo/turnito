import React, { ReactNode, useMemo } from 'react';

import { WFieldAction, WSelectField, WTextField } from 'components/forms/v4';

import { STATUS_OPTIONS } from '../../appointment.functions';
import { build_time_slots, format_minutes } from '../../schedule.functions';
import { ScheduleData } from '../../use_schedule_data';
import { CURRENCY } from '../../../services/constants';
import { AppointmentForm } from './appointment.form';

import './AppointmentFormFields.scss';

// buttons next to the selects to create the missing option on the fly
interface AppointmentCreateActions {
  client?: ReactNode;
  service?: ReactNode;
  collaborator?: ReactNode;
}

interface AppointmentFormFieldsProps {
  item: AppointmentForm;
  data: ScheduleData;
  conflict_messages: string[];
  warning_messages: string[];
  on_string_change: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  on_start_change: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  on_specialty_change: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  // the slot already sets date and time, status stays as booked
  hide_slot_fields?: boolean;
  create_actions?: AppointmentCreateActions;
}

// only enabled options, plus the selected one so editing an old cita still shows it
const keep_enabled = <T extends { _id: string; status: string }>(items: T[], selected_id?: string) => (
  items.filter((entry) => entry.status !== 'disabled' || entry._id === selected_id)
);

const AppointmentFormFields = ({
  item,
  data,
  conflict_messages,
  warning_messages,
  on_string_change,
  on_start_change,
  on_specialty_change,
  hide_slot_fields = false,
  create_actions = {},
}: AppointmentFormFieldsProps) => {
  const { s_settings, clients, collaborators, services, specialties } = data;

  const hour_options = useMemo(() => {
    const options = build_time_slots(s_settings.start_hour, s_settings.gap, s_settings.day_hours)
    .map((slot) => ({ value: String(slot.key), label: format_minutes(slot.key) }));
    if (item.start !== undefined && !options.some((option) => option.value === String(item.start))) {
      options.unshift({ value: String(item.start), label: format_minutes(item.start) });
    }
    return options;
  }, [s_settings, item.start]);

  const client_options = useMemo(() => keep_enabled(clients, item.client_id)
  .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || a.name.localeCompare(b.name))
  .map((client) => ({ value: client._id, label: client.featured ? `★ ${client.name}` : client.name })), [clients, item.client_id]);

  const specialty_options = useMemo(() => (
    specialties.map((specialty) => ({ value: specialty._id, label: specialty.name }))
  ), [specialties]);

  const service_options = useMemo(() => keep_enabled(services, item.service_id)
  .filter((service) => !item.specialty_id || service.specialty_id === item.specialty_id)
  .map((service) => ({
    value: service._id,
    label: `${service.name} · ${service.duration} min · ${CURRENCY} ${service.price}`,
  })), [services, item.service_id, item.specialty_id]);

  const collaborator_options = useMemo(() => keep_enabled(collaborators, item.collaborator_id)
  .map((collaborator) => ({ value: collaborator._id, label: collaborator.name })), [collaborators, item.collaborator_id]);

  const has_messages = conflict_messages.length > 0 || warning_messages.length > 0;

  return (
    <>
      {!hide_slot_fields && (
        <>
          <WTextField name="date" label="Fecha" type="date" value={item.date} on_change={on_string_change} />
          <WSelectField
            name="start"
            label="Hora"
            value={item.start === undefined ? '' : String(item.start)}
            options={hour_options}
            placeholder="Seleccionar hora"
            on_change={on_start_change}
          />
        </>
      )}
      <WFieldAction action={create_actions.client}>
        <WSelectField
          name="client_id"
          label="Cliente"
          value={item.client_id}
          options={client_options}
          placeholder={clients.length ? 'Seleccionar cliente' : 'No hay clientes registrados'}
          on_change={on_string_change}
        />
      </WFieldAction>
      <WSelectField
        name="specialty_id"
        label="Especialidad (filtro)"
        value={item.specialty_id}
        options={specialty_options}
        placeholder="Todas las especialidades"
        allow_empty={true}
        on_change={on_specialty_change}
      />
      <WFieldAction action={create_actions.service}>
        <WSelectField
          name="service_id"
          label="Servicio"
          value={item.service_id}
          options={service_options}
          placeholder={services.length ? 'Seleccionar servicio' : 'No hay servicios registrados'}
          on_change={on_string_change}
        />
      </WFieldAction>
      <WFieldAction action={create_actions.collaborator}>
        <WSelectField
          name="collaborator_id"
          label="Colaborador"
          value={item.collaborator_id}
          options={collaborator_options}
          placeholder={collaborators.length ? 'Seleccionar colaborador' : 'No hay colaboradores registrados'}
          on_change={on_string_change}
        />
      </WFieldAction>
      {!hide_slot_fields && (
        <WSelectField name="status" label="Estado" value={item.status} options={STATUS_OPTIONS} on_change={on_string_change} />
      )}
      <WTextField name="notes" label="Notas" multiline={true} rows={2} value={item.notes} on_change={on_string_change} />
      {has_messages && (
        <div className="appointment-form-messages">
          {conflict_messages.map((message) => <span key={message} className="error">{message}</span>)}
          {warning_messages.map((message) => <span key={message} className="warning">{message}</span>)}
        </div>
      )}
    </>
  );
};

export { AppointmentFormFields };
export type { AppointmentCreateActions };
