import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Modal } from '@mui/material';

import { BUTTON_LABELS, RemoveDialog } from 'components/generics/v2';
import { Flex } from 'components/grids/v5';
import { ContentTitle } from 'components/titles/v3';
import { useFormReducer } from 'generics/functions/forms/v2';
import { WButton } from 'components/forms/v3';
import { WTextField } from 'components/forms/v4';
import { Specialty } from 'app/models/specialties.model';
import { edit, remove } from 'app/slices/schedule/specialties.slice';

interface EditSpecialtyDialogProps {
  specialty: Specialty | null;
  on_close: () => void;
}

const DIALOG_HEADER = {
  context: 'Especialidades',
  title: 'Editar especialidad',
};

const EditSpecialtyDialog = ({ specialty, on_close }: EditSpecialtyDialogProps) => {
  const dispatch = useDispatch();
  const { item, set_item, on_string_change } = useFormReducer<Partial<Specialty>>({});

  useEffect(() => {
    if (specialty) set_item(specialty);
  }, [specialty, set_item]);

  const on_update_click = () => {
    if (!specialty) return;
    dispatch(edit({
      ...specialty,
      name: (item.name || '').trim(),
      updated_at: new Date().toISOString(),
    }));
    on_close();
  };

  const on_remove = () => {
    if (specialty) dispatch(remove({ _id: specialty._id }));
    on_close();
  };

  return (
    <Modal open={!!specialty} onClose={on_close}>
      <Flex class_name="dialog-generic-flex text-separator">
        <ContentTitle config={DIALOG_HEADER} />
        <Flex.Scrap class_name="form-scrap">
          <WTextField name="name" label="Nombre" value={item.name} on_change={on_string_change} />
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

export { EditSpecialtyDialog };
