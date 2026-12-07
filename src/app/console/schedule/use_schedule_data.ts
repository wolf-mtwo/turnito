import { useMemo } from 'react';
import { useSelector } from 'react-redux';

import { Appointment } from 'app/models/appointments.model';
import { Client } from 'app/models/clients.model';
import { Collaborator } from 'app/models/collaborators.model';
import { Service } from 'app/models/services.model';
import { Specialty } from 'app/models/specialties.model';
import { ScheduleSettings } from 'app/slices/schedule/settings.slice';

interface ScheduleDataState {
  s_appointments: Appointment[];
  s_clients: Client[];
  s_collaborators: Collaborator[];
  s_services: Service[];
  s_specialties: Specialty[];
  s_settings: ScheduleSettings;
}

const select_appointments = (state: ScheduleDataState) => state.s_appointments;
const select_clients = (state: ScheduleDataState) => state.s_clients;
const select_collaborators = (state: ScheduleDataState) => state.s_collaborators;
const select_services = (state: ScheduleDataState) => state.s_services;
const select_specialties = (state: ScheduleDataState) => state.s_specialties;
const select_settings = (state: ScheduleDataState) => state.s_settings;

const by_area = <T extends { area_id: string }>(items: T[], area_id?: string) => (
  area_id ? items.filter((item) => item.area_id === area_id) : items
);

const to_map = <T extends { _id: string }>(items: T[]) => (
  new Map(items.map((item) => [item._id, item]))
);

// everything a cita needs, scoped to the current area
const use_schedule_data = (area_id?: string) => {
  const all_appointments = useSelector(select_appointments);
  const all_clients = useSelector(select_clients);
  const all_collaborators = useSelector(select_collaborators);
  const all_services = useSelector(select_services);
  const all_specialties = useSelector(select_specialties);
  const s_settings = useSelector(select_settings);

  return useMemo(() => {
    const appointments = by_area(all_appointments, area_id);
    const clients = by_area(all_clients, area_id);
    const collaborators = by_area(all_collaborators, area_id);
    const services = by_area(all_services, area_id);
    const specialties = by_area(all_specialties, area_id);
    return {
      s_settings,
      appointments,
      clients,
      collaborators,
      services,
      specialties,
      client_map: to_map(clients),
      collaborator_map: to_map(collaborators),
      service_map: to_map(services),
      specialty_map: to_map(specialties),
    };
  }, [all_appointments, all_clients, all_collaborators, all_services, all_specialties, s_settings, area_id]);
};

type ScheduleData = ReturnType<typeof use_schedule_data>;

export { use_schedule_data };
export type { ScheduleData };
