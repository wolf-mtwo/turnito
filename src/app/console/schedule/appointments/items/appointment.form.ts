import React, { useMemo, useState } from 'react';

import { Appointment } from 'app/models/appointments.model';
import { Client } from 'app/models/clients.model';
import { Collaborator } from 'app/models/collaborators.model';
import { Service } from 'app/models/services.model';

import { find_conflicts, format_time_range } from '../../appointment.functions';
import { from_date_key, parse_hour } from '../../schedule.functions';
import { ScheduleData } from '../../use_schedule_data';

// specialty_id only narrows the service list, it is not stored
type AppointmentForm = Partial<Appointment> & { specialty_id?: string };

const INITIAL_FORM: AppointmentForm = {
  status: 'booked',
};

const is_valid_appointment = (item: AppointmentForm) => (
  !!item.client_id
  && !!item.service_id
  && !!item.collaborator_id
  && !!item.date
  && Number.isFinite(item.start)
);

const build_appointment_fields = (item: AppointmentForm, data: ScheduleData) => ({
  client_id: item.client_id || '',
  collaborator_id: item.collaborator_id || '',
  service_id: item.service_id || '',
  date: item.date || '',
  start: item.start ?? 0,
  // keep the booked duration unless the service changed
  duration: data.service_map.get(item.service_id || '')?.duration || item.duration || 0,
  status: item.status || 'booked',
  notes: item.notes?.trim() || undefined,
});

const use_appointment_form = (data: ScheduleData, initial: AppointmentForm) => {
  const [item, set_item] = useState<AppointmentForm>(initial);

  const on_string_change = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    event.stopPropagation();
    set_item({ ...item, [event.target.name]: event.target.value });
  };

  const on_start_change = (event: React.ChangeEvent<HTMLSelectElement>) => {
    event.stopPropagation();
    set_item({ ...item, start: parseInt(event.target.value, 10) });
  };

  const on_specialty_change = (event: React.ChangeEvent<HTMLSelectElement>) => {
    event.stopPropagation();
    const specialty_id = event.target.value;
    const service = data.service_map.get(item.service_id || '');
    const keep_service = !specialty_id || service?.specialty_id === specialty_id;
    set_item({ ...item, specialty_id, service_id: keep_service ? item.service_id : undefined });
  };

  // created on the fly from the form, select them right away
  const on_client_created = (client: Client) => {
    set_item((current) => ({ ...current, client_id: client._id }));
  };

  const on_collaborator_created = (collaborator: Collaborator) => {
    set_item((current) => ({ ...current, collaborator_id: collaborator._id }));
  };

  const on_service_created = (service: Service) => {
    // move the filter so the new service is listed
    set_item((current) => ({
      ...current,
      service_id: service._id,
      specialty_id: current.specialty_id ? service.specialty_id : undefined,
    }));
  };

  const fields = useMemo(() => build_appointment_fields(item, data), [item, data]);

  const conflicts = useMemo(() => find_conflicts({ ...fields, _id: item._id }, data.appointments), [fields, item._id, data.appointments]);

  const conflict_messages = useMemo(() => {
    const messages: string[] = [];
    if (conflicts.collaborator) {
      const name = data.collaborator_map.get(conflicts.collaborator.collaborator_id)?.name || 'El colaborador';
      messages.push(`${name} ya tiene una cita ${format_time_range(conflicts.collaborator)}`);
    }
    if (conflicts.client) {
      const name = data.client_map.get(conflicts.client.client_id)?.name || 'El cliente';
      messages.push(`${name} ya tiene una cita ${format_time_range(conflicts.client)}`);
    }
    return messages;
  }, [conflicts, data]);

  const warning_messages = useMemo(() => {
    const messages: string[] = [];
    if (!fields.date || !Number.isFinite(item.start)) return messages;
    const { start_hour, day_hours, work_days } = data.s_settings;
    if (!work_days.includes(from_date_key(fields.date).getDay())) {
      messages.push('La fecha no es un día laboral');
    }
    const day_start = parse_hour(start_hour);
    if (fields.start < day_start || fields.start + fields.duration > day_start + (day_hours * 60)) {
      messages.push('La cita queda fuera del horario de atención');
    }
    return messages;
  }, [fields, item.start, data.s_settings]);

  const can_save = is_valid_appointment(item) && conflict_messages.length === 0;

  return {
    item,
    set_item,
    fields,
    conflict_messages,
    warning_messages,
    can_save,
    on_string_change,
    on_start_change,
    on_specialty_change,
    on_client_created,
    on_collaborator_created,
    on_service_created,
  };
};

export { INITIAL_FORM, is_valid_appointment, build_appointment_fields, use_appointment_form };
export type { AppointmentForm };
