import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Modal } from '@mui/material';

import { BUTTON_LABELS, RemoveDialog } from 'components/generics/v2';
import { Flex } from 'components/grids/v5';
import { ContentTitle } from 'components/titles/v3';
import { useFormReducer } from 'generics/functions/forms/v2';
import { WButton } from 'components/forms/v3';
import { Client } from 'app/models/clients.model';
import { edit, remove } from 'app/slices/sales/clients.slice';

import { ClientFormFields } from './ClientFormFields';

interface EditClientDialogProps {
  client: Client | null;
  on_close: () => void;
  on_removed?: () => void;
}

const DIALOG_HEADER = {
  context: 'Clientes',
  title: 'Editar cliente',
};

const DEFAULTS = {
  featured: false,
  status: 'enabled' as const,
};

const EditClientDialog = ({ client, on_close, on_removed }: EditClientDialogProps) => {
  const dispatch = useDispatch();
  const { item, set_item, on_string_change, on_checkbox_change } = useFormReducer<Partial<Client>>({});

  useEffect(() => {
    if (client) set_item({ ...DEFAULTS, ...client });
  }, [client, set_item]);

  const on_status_change = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    set_item({ ...item, status: event.target.checked ? 'enabled' : 'disabled' });
  };

  const on_update_click = () => {
    if (!client) return;
    dispatch(edit({
      ...client,
      name: (item.name || '').trim(),
      phone: item.phone?.trim(),
      email: item.email?.trim(),
      featured: !!item.featured,
      status: item.status || 'enabled',
      updated_at: new Date().toISOString(),
    }));
    on_close();
  };

  const on_remove = () => {
    if (client) dispatch(remove({ _id: client._id }));
    on_close();
    on_removed?.();
  };

  return (
    <Modal open={!!client} onClose={on_close}>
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
          <RemoveDialog label={BUTTON_LABELS.REMOVE} on_click={on_remove} />
          <WButton variant="outlined" on_click={on_close} label={BUTTON_LABELS.CANCEL} />
          <WButton variant="contained" on_click={on_update_click} label={BUTTON_LABELS.UPDATE} disabled={!item.name?.trim()} />
        </Flex.Buttoms>
      </Flex>
    </Modal>
  );
};

export { EditClientDialog };
