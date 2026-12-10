import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuid_v4 } from 'uuid';

import { Area } from 'administrator/models/area.model';
import { Client } from 'app/models/clients.model';
import { Collaborator } from 'app/models/collaborators.model';
import { Service } from 'app/models/services.model';
import { Specialty } from 'app/models/specialties.model';
import { create as create_specialty } from 'app/slices/schedule/specialties.slice';
import { create as create_service } from 'app/slices/schedule/services.slice';
import { create as create_collaborator } from 'app/slices/schedule/collaborators.slice';
import { create as create_client } from 'app/slices/sales/clients.slice';

import { BusinessTemplate, TemplatePerson } from './business.templates';

interface BusinessState {
  s_specialties: Specialty[];
  s_services: Service[];
  s_collaborators: Collaborator[];
  s_clients: Client[];
}

interface TemplateResult {
  specialties: number;
  services: number;
  collaborators: number;
  clients: number;
}

const select_specialties = (state: BusinessState) => state.s_specialties;
const select_services = (state: BusinessState) => state.s_services;
const select_collaborators = (state: BusinessState) => state.s_collaborators;
const select_clients = (state: BusinessState) => state.s_clients;

const normalize = (name: string) => name.trim().toLowerCase();

const names_in_area = (items: { area_id: string; name: string }[], area_id: string) => (
  new Set(items.filter((item) => item.area_id === area_id).map((item) => normalize(item.name)))
);

const build_person = (person: TemplatePerson, area_id: string, now: string) => ({
  _id: uuid_v4(),
  area_id,
  name: person.name,
  phone: person.phone,
  email: person.email,
  featured: false,
  status: 'enabled' as const,
  created_at: now,
  updated_at: now,
});

// adds a template to the area, skipping anything that already exists with the same name
const use_business_template = () => {
  const dispatch = useDispatch();
  const specialties = useSelector(select_specialties);
  const services = useSelector(select_services);
  const collaborators = useSelector(select_collaborators);
  const clients = useSelector(select_clients);

  const apply_template = (template: BusinessTemplate, area: Area): TemplateResult => {
    const now = new Date().toISOString();
    const result: TemplateResult = { specialties: 0, services: 0, collaborators: 0, clients: 0 };

    // existing specialties are reused so new services link to them
    const specialty_ids = new Map(specialties
    .filter((item) => item.area_id === area._id)
    .map((item) => [normalize(item.name), item._id]));

    template.specialties.forEach((name) => {
      if (specialty_ids.has(normalize(name))) return;
      const specialty: Specialty = { _id: uuid_v4(), area_id: area._id, name, created_at: now, updated_at: now };
      specialty_ids.set(normalize(name), specialty._id);
      dispatch(create_specialty(specialty));
      result.specialties += 1;
    });

    const service_names = names_in_area(services, area._id);
    template.services.forEach((entry) => {
      if (service_names.has(normalize(entry.name))) return;
      dispatch(create_service({
        _id: uuid_v4(),
        area_id: area._id,
        name: entry.name,
        specialty_id: specialty_ids.get(normalize(entry.specialty)) || '',
        duration: entry.duration,
        price: entry.price,
        status: 'enabled',
        created_at: now,
        updated_at: now,
      }));
      result.services += 1;
    });

    const collaborator_names = names_in_area(collaborators, area._id);
    template.collaborators
    .filter((person) => !collaborator_names.has(normalize(person.name)))
    .forEach((person) => {
      dispatch(create_collaborator(build_person(person, area._id, now)));
      result.collaborators += 1;
    });

    const client_names = names_in_area(clients, area._id);
    template.clients
    .filter((person) => !client_names.has(normalize(person.name)))
    .forEach((person) => {
      dispatch(create_client(build_person(person, area._id, now)));
      result.clients += 1;
    });

    return result;
  };

  const area_is_empty = (area_id: string) => (
    !specialties.some((item) => item.area_id === area_id) && !services.some((item) => item.area_id === area_id)
  );

  return { apply_template, area_is_empty };
};

export { use_business_template };
export type { TemplateResult };
