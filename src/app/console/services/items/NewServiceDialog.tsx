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
import { Service } from 'app/models/services.model';
import { Specialty } from 'app/models/specialties.model';
import { create } from 'app/slices/schedule/services.slice';

import { NewSpecialtyDialog } from '../../specialties/items/NewSpecialtyDialog';
import { NEW_BUTTON_LABEL } from '../constants';
import { ServiceFormFields } from './ServiceFormFields';
import { INITIAL_FORM, build_service_fields, is_valid_service, use_service_handlers } from './service.form';

interface NewServiceDialogProps {
  area: Area;
  specialties: Specialty[];
  on_created?: (service: Service) => void;
  label?: string;
  variant?: 'text' | 'outlined' | 'contained';
}

const DIALOG_HEADER = {
  context: 'Servicios',
  title: NEW_BUTTON_LABEL,
};

const NewServiceDialog = ({ area, specialties, on_created, label = NEW_BUTTON_LABEL, variant = 'contained' }: NewServiceDialogProps) => {
  const dispatch = useDispatch();
  const [open, set_open] = useState(false);
  const { item, set_item, on_string_change } = useFormReducer<Partial<Service>>({ area_id: area._id, ...INITIAL_FORM });
  const { on_number_change, on_status_change } = use_service_handlers(item, set_item);

  const on_open_click = () => {
    set_open(true);
  };

  const on_close = () => {
    set_open(false);
  };

  const on_specialty_created = (specialty: Specialty) => {
    set_item({ ...item, specialty_id: specialty._id });
  };

  const on_create_click = () => {
    const now = new Date().toISOString();
    const service: Service = {
      _id: uuid_v4(),
      area_id: area._id,
      ...build_service_fields(item),
      created_at: now,
      updated_at: now,
    };
    dispatch(create(service));
    set_item({ area_id: area._id, ...INITIAL_FORM });
    set_open(false);
    on_created?.(service);
  };

  return (
    <>
      <WButton variant={variant} on_click={on_open_click} label={label} />
      <Modal open={open} onClose={on_close}>
        <Flex class_name="dialog-generic-flex text-separator">
          <ContentTitle config={DIALOG_HEADER} />
          <Flex.Scrap class_name="form-scrap">
            <ServiceFormFields
              item={item}
              specialties={specialties}
              on_string_change={on_string_change}
              on_number_change={on_number_change}
              on_status_change={on_status_change}
              specialty_action={<NewSpecialtyDialog area={area} label="Nueva" variant="text" on_created={on_specialty_created} />}
            />
          </Flex.Scrap>
          <Flex.Buttoms>
            <WButton variant="outlined" on_click={on_close} label={BUTTON_LABELS.CANCEL} />
            <WButton variant="contained" on_click={on_create_click} label={BUTTON_LABELS.CREATE} disabled={!is_valid_service(item)} />
          </Flex.Buttoms>
        </Flex>
      </Modal>
    </>
  );
};

export { NewServiceDialog };
