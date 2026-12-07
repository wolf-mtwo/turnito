import React from 'react';
import { FormControlLabel, Switch } from '@mui/material';

import { WTextField } from 'components/forms/v4';
import { Collaborator } from 'app/models/collaborators.model';

interface CollaboratorFormFieldsProps {
  item: Partial<Collaborator>;
  on_string_change: (event: any) => void;
  on_checkbox_change: (event: any) => void;
  on_status_change: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const CollaboratorFormFields = ({ item, on_string_change, on_checkbox_change, on_status_change }: CollaboratorFormFieldsProps) => (
  <>
    <WTextField name="name" label="Nombre" value={item.name} on_change={on_string_change} />
    <WTextField name="phone" label="Teléfono" value={item.phone} on_change={on_string_change} />
    <WTextField name="email" label="Correo" value={item.email} on_change={on_string_change} />
    <FormControlLabel
      label="Destacado"
      control={<Switch name="featured" checked={!!item.featured} onChange={on_checkbox_change} />}
    />
    <FormControlLabel
      label={item.status === 'disabled' ? 'Estado: deshabilitado' : 'Estado: habilitado'}
      control={<Switch name="status" checked={item.status !== 'disabled'} onChange={on_status_change} />}
    />
  </>
);

export { CollaboratorFormFields };
