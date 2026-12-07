import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

import { BUTTON_LABELS } from 'components/generics/v2';
import { toast } from 'generics/services/v4';
import { useFormReducer } from 'generics/functions/forms/v2';
import { WButton, WTextField } from 'components/forms/v3';
import { Area } from 'administrator/models/area.model';
import { Client } from 'app/models/clients.model';

import { service, NEW_BUTTON_LABEL } from '../constants';
import './NewClientDialog.scss';

interface NewClientDialogProps {
  open: boolean;
  area: Area;
  on_close: () => void;
  on_created: (client: Client) => void;
}

const NewClientDialog = ({ open, area, on_close, on_created }: NewClientDialogProps) => {
  const [saving, set_saving] = useState(false);
  const { item, set_item, on_string_change } = useFormReducer<Partial<Client>>({ area_id: area._id });

  const reset_form = () => {
    set_item({ area_id: area._id });
  };

  const on_cancel_click = () => {
    on_close();
  };

  const on_create_click = () => {
    set_saving(true);
    service.create(item)
    .then(({ data }) => {
      reset_form();
      on_created(data);
    })
    .catch(toast.api_danger)
    .finally(() => set_saving(false));
  };

  return (
    <Dialog open={open} onClose={on_close} fullWidth maxWidth="sm">
      <DialogTitle>{NEW_BUTTON_LABEL}</DialogTitle>
      <DialogContent className="new-client-dialog-content">
        <WTextField name="name" label="Nombre" value={item.name} onChange={on_string_change} />
        <WTextField name="email" label="Correo" value={item.email} onChange={on_string_change} />
        <WTextField name="phone" label="Teléfono" value={item.phone} onChange={on_string_change} />
        <WTextField multiline rows={4} name="description" label="Descripción" value={item.description} onChange={on_string_change} />
      </DialogContent>
      <DialogActions className="new-client-dialog-actions">
        <WButton variant="outlined" on_click={on_cancel_click} label={BUTTON_LABELS.CANCEL} disabled={saving} />
        <WButton variant="contained" on_click={on_create_click} label={BUTTON_LABELS.CREATE} disabled={saving || !item.name} />
      </DialogActions>
    </Dialog>
  );
};

export { NewClientDialog };
