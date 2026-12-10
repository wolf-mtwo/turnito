import React, { ReactNode } from 'react';
import { FormControlLabel, Switch } from '@mui/material';

import { WFieldAction, WSelectField, WTextField } from 'components/forms/v4';
import { Service } from 'app/models/services.model';
import { Specialty } from 'app/models/specialties.model';

import { CURRENCY } from '../constants';

interface ServiceFormFieldsProps {
  item: Partial<Service>;
  specialties: Specialty[];
  on_string_change: (event: any) => void;
  on_number_change: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  on_status_change: (event: React.ChangeEvent<HTMLInputElement>) => void;
  // e.g. a button to create a specialty on the fly
  specialty_action?: ReactNode;
}

const to_text = (value?: number) => (value === undefined || isNaN(value) ? '' : String(value));

const ServiceFormFields = ({
  item,
  specialties,
  on_string_change,
  on_number_change,
  on_status_change,
  specialty_action,
}: ServiceFormFieldsProps) => {
  const specialty_options = specialties.map((specialty) => ({ value: specialty._id, label: specialty.name }));

  return (
    <>
      <WTextField name="name" label="Nombre" value={item.name} on_change={on_string_change} />
      <WFieldAction action={specialty_action}>
        <WSelectField
          name="specialty_id"
          label="Especialidad"
          value={item.specialty_id}
          options={specialty_options}
          placeholder={specialties.length ? 'Seleccionar especialidad' : 'No hay especialidades registradas'}
          on_change={on_string_change}
        />
      </WFieldAction>
      <WTextField name="duration" label="Duración (min)" type="number" value={to_text(item.duration)} on_change={on_number_change} />
      <WTextField name="price" label={`Precio (${CURRENCY})`} type="number" value={to_text(item.price)} on_change={on_number_change} />
      <FormControlLabel
        label={item.status === 'disabled' ? 'Estado: deshabilitado' : 'Estado: habilitado'}
        control={<Switch name="status" checked={item.status !== 'disabled'} onChange={on_status_change} />}
      />
    </>
  );
};

export { ServiceFormFields };
