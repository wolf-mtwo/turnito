import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Modal } from '@mui/material';

import { BUTTON_LABELS, RemoveDialog } from 'components/generics/v2';
import { Flex } from 'components/grids/v5';
import { ContentTitle } from 'components/titles/v3';
import { useFormReducer } from 'generics/functions/forms/v2';
import { WButton } from 'components/forms/v3';
import { Collaborator } from 'app/models/collaborators.model';
import { edit, remove } from 'app/slices/schedule/collaborators.slice';

import { CollaboratorFormFields } from './CollaboratorFormFields';

interface EditCollaboratorDialogProps {
  collaborator: Collaborator | null;
  on_close: () => void;
}

const DIALOG_HEADER = {
  context: 'Colaboradores',
  title: 'Editar colaborador',
};

const DEFAULTS = {
  featured: false,
  status: 'enabled' as const,
};

const EditCollaboratorDialog = ({ collaborator, on_close }: EditCollaboratorDialogProps) => {
  const dispatch = useDispatch();
  const { item, set_item, on_string_change, on_checkbox_change } = useFormReducer<Partial<Collaborator>>({});

  useEffect(() => {
    if (collaborator) set_item({ ...DEFAULTS, ...collaborator });
  }, [collaborator, set_item]);

  const on_status_change = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    set_item({ ...item, status: event.target.checked ? 'enabled' : 'disabled' });
  };

  const on_update_click = () => {
    if (!collaborator) return;
    dispatch(edit({
      ...collaborator,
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
    if (collaborator) dispatch(remove({ _id: collaborator._id }));
    on_close();
  };

  return (
    <Modal open={!!collaborator} onClose={on_close}>
      <Flex class_name="dialog-generic-flex text-separator">
        <ContentTitle config={DIALOG_HEADER} />
        <Flex.Scrap class_name="form-scrap">
          <CollaboratorFormFields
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

export { EditCollaboratorDialog };
