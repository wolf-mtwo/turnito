import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Modal } from '@mui/material';
import { v4 as uuid_v4 } from 'uuid';

import { BUTTON_LABELS } from 'components/generics/v2';
import { Flex } from 'components/grids/v5';
import { ContentTitle } from 'components/titles/v3';
import { useFormReducer } from 'generics/functions/forms/v2';
import { WButton } from 'components/forms/v3';
import { Area } from 'administrator/models/area.model';
import { Client, ClientStatus } from 'app/models/clients.model';
import { create } from 'app/slices/sales/clients.slice';

import { NEW_BUTTON_LABEL } from '../constants';
import { ClientFormFields } from './ClientFormFields';

interface NewClientDialogProps {
  area: Area;
  on_created?: (client: Client) => void;
  label?: string;
  variant?: 'text' | 'outlined' | 'contained';
}

const DIALOG_HEADER = {
  context: 'Clientes',
  title: NEW_BUTTON_LABEL,
};

const INITIAL_FORM = {
  featured: false,
  status: 'enabled' as ClientStatus,
};

const NewClientDialog = ({ area, on_created, label = NEW_BUTTON_LABEL, variant = 'contained' }: NewClientDialogProps) => {
  const dispatch = useDispatch();
  const [open, set_open] = useState(false);
  const { item, set_item, on_string_change, on_checkbox_change } = useFormReducer<Partial<Client>>({ area_id: area._id, ...INITIAL_FORM });

  const reset_form = () => {
    set_item({ area_id: area._id, ...INITIAL_FORM });
  };

  const on_open_click = () => {
    set_open(true);
  };

  const on_close = () => {
    set_open(false);
  };

  const on_status_change = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    set_item({ ...item, status: event.target.checked ? 'enabled' : 'disabled' });
  };

  const on_create_click = () => {
    const now = new Date().toISOString();
    const client: Client = {
      _id: uuid_v4(),
      area_id: area._id,
      name: (item.name || '').trim(),
      phone: item.phone?.trim(),
      email: item.email?.trim(),
      featured: !!item.featured,
      status: item.status || 'enabled',
      created_at: now,
      updated_at: now,
    };
    dispatch(create(client));
    reset_form();
    set_open(false);
    on_created?.(client);
  };

  return (
    <>
      <WButton variant={variant} on_click={on_open_click} label={label} />
      <Modal open={open} onClose={on_close}>
        <Flex class_name="dialog-generic-flex text-separator">
          <ContentTitle config={DIALOG_HEADER} />
          <Flex.Scrap class_name="form-scrap">
            <ClientFormFields
              item={item}
              on_string_change={on_string_change}
              on_checkbox_change={on_checkbox_change}
              on_status_change={on_status_change}
            />
          </Flex.Scrap>
          <Flex.Buttoms>
            <WButton variant="outlined" on_click={on_close} label={BUTTON_LABELS.CANCEL} />
            <WButton variant="contained" on_click={on_create_click} label={BUTTON_LABELS.CREATE} disabled={!item.name?.trim()} />
          </Flex.Buttoms>
        </Flex>
      </Modal>
    </>
  );
};

export { NewClientDialog };
