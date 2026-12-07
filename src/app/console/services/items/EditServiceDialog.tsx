import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Modal } from '@mui/material';

import { BUTTON_LABELS, RemoveDialog } from 'components/generics/v2';
import { Flex } from 'components/grids/v5';
import { ContentTitle } from 'components/titles/v3';
import { useFormReducer } from 'generics/functions/forms/v2';
import { WButton } from 'components/forms/v3';
import { Service } from 'app/models/services.model';
import { Specialty } from 'app/models/specialties.model';
import { edit, remove } from 'app/slices/schedule/services.slice';

import { ServiceFormFields } from './ServiceFormFields';
import { INITIAL_FORM, build_service_fields, is_valid_service, use_service_handlers } from './service.form';

interface EditServiceDialogProps {
  service: Service | null;
  specialties: Specialty[];
  on_close: () => void;
}

const DIALOG_HEADER = {
  context: 'Servicios',
  title: 'Editar servicio',
};

const EditServiceDialog = ({ service, specialties, on_close }: EditServiceDialogProps) => {
  const dispatch = useDispatch();
  const { item, set_item, on_string_change } = useFormReducer<Partial<Service>>({});
  const { on_number_change, on_status_change } = use_service_handlers(item, set_item);

  useEffect(() => {
    if (service) set_item({ ...INITIAL_FORM, ...service });
  }, [service, set_item]);

  const on_update_click = () => {
    if (!service) return;
    dispatch(edit({
      ...service,
      ...build_service_fields(item),
      updated_at: new Date().toISOString(),
    }));
    on_close();
  };

  const on_remove = () => {
    if (service) dispatch(remove({ _id: service._id }));
    on_close();
  };

  return (
    <Modal open={!!service} onClose={on_close}>
      <Flex class_name="dialog-generic-flex text-separator">
        <ContentTitle config={DIALOG_HEADER} />
        <Flex.Scrap class_name="form-scrap">
          <ServiceFormFields
            item={item}
            specialties={specialties}
            on_string_change={on_string_change}
            on_number_change={on_number_change}
            on_status_change={on_status_change}
          />
        </Flex.Scrap>
        <Flex.Buttoms>
          <RemoveDialog label={BUTTON_LABELS.REMOVE} on_click={on_remove} />
          <WButton variant="outlined" on_click={on_close} label={BUTTON_LABELS.CANCEL} />
          <WButton variant="contained" on_click={on_update_click} label={BUTTON_LABELS.UPDATE} disabled={!is_valid_service(item)} />
        </Flex.Buttoms>
      </Flex>
    </Modal>
  );
};

export { EditServiceDialog };
