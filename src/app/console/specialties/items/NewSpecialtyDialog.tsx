import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Modal } from '@mui/material';
import { v4 as uuid_v4 } from 'uuid';

import { BUTTON_LABELS } from 'components/generics/v2';
import { Flex } from 'components/grids/v5';
import { ContentTitle } from 'components/titles/v3';
import { useFormReducer } from 'generics/functions/forms/v2';
import { WButton } from 'components/forms/v3';
import { WTextField } from 'components/forms/v4';
import { Area } from 'administrator/models/area.model';
import { Specialty } from 'app/models/specialties.model';
import { create } from 'app/slices/schedule/specialties.slice';

import { NEW_BUTTON_LABEL } from '../constants';

interface NewSpecialtyDialogProps {
  area: Area;
  on_created?: (specialty: Specialty) => void;
  label?: string;
  variant?: 'text' | 'outlined' | 'contained';
}

const DIALOG_HEADER = {
  context: 'Especialidades',
  title: NEW_BUTTON_LABEL,
};

const NewSpecialtyDialog = ({ area, on_created, label = NEW_BUTTON_LABEL, variant = 'contained' }: NewSpecialtyDialogProps) => {
  const dispatch = useDispatch();
  const [open, set_open] = useState(false);
  const { item, set_item, on_string_change } = useFormReducer<Partial<Specialty>>({ area_id: area._id });

  const on_open_click = () => {
    set_open(true);
  };

  const on_close = () => {
    set_open(false);
  };

  const on_create_click = () => {
    const now = new Date().toISOString();
    const specialty: Specialty = {
      _id: uuid_v4(),
      area_id: area._id,
      name: (item.name || '').trim(),
      created_at: now,
      updated_at: now,
    };
    dispatch(create(specialty));
    set_item({ area_id: area._id });
    set_open(false);
    on_created?.(specialty);
  };

  return (
    <>
      <WButton variant={variant} on_click={on_open_click} label={label} />
      <Modal open={open} onClose={on_close}>
        <Flex class_name="dialog-generic-flex text-separator">
          <ContentTitle config={DIALOG_HEADER} />
          <Flex.Scrap class_name="form-scrap">
            <WTextField name="name" label="Nombre" value={item.name} on_change={on_string_change} />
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

export { NewSpecialtyDialog };
