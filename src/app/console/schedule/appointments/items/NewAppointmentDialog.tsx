import React from 'react';
import { useDispatch } from 'react-redux';
import { Modal } from '@mui/material';
import { v4 as uuid_v4 } from 'uuid';

import { BUTTON_LABELS } from 'components/generics/v2';
import { Flex } from 'components/grids/v5';
import { ContentTitle } from 'components/titles/v3';
import { WButton } from 'components/forms/v3';
import { Area } from 'administrator/models/area.model';
import { create } from 'app/slices/schedule/appointments.slice';

import { NewClientDialog } from '../../../clients/items/NewClientDialog';
import { NewCollaboratorDialog } from '../../../collaborators/items/NewCollaboratorDialog';
import { NewServiceDialog } from '../../../services/items/NewServiceDialog';
import { use_schedule_data } from '../../use_schedule_data';
import { AppointmentCreateActions, AppointmentFormFields } from './AppointmentFormFields';
import { AppointmentForm, INITIAL_FORM, use_appointment_form } from './appointment.form';

type AppointmentInitial = Pick<AppointmentForm, 'date' | 'start' | 'client_id'>;

interface NewAppointmentDialogProps {
  area: Area;
  open: boolean;
  initial?: AppointmentInitial;
  // opened from a grid slot: shown in the header, date, time and status come fixed
  slot_label?: string;
  on_close: () => void;
}

interface NewAppointmentContentProps {
  area: Area;
  initial?: AppointmentInitial;
  slot_label?: string;
  on_close: () => void;
}

const DIALOG_HEADER = {
  context: 'Citas',
  title: 'Nueva cita',
};

const NewAppointmentContent = ({ area, initial, slot_label, on_close }: NewAppointmentContentProps) => {
  const dispatch = useDispatch();
  const data = use_schedule_data(area._id);
  const form = use_appointment_form(data, { ...INITIAL_FORM, ...initial });
  const create_actions: AppointmentCreateActions = {
    client: <NewClientDialog area={area} label="Nuevo" variant="text" on_created={form.on_client_created} />,
    service: <NewServiceDialog area={area} specialties={data.specialties} label="Nuevo" variant="text" on_created={form.on_service_created} />,
    collaborator: <NewCollaboratorDialog area={area} label="Nuevo" variant="text" on_created={form.on_collaborator_created} />,
  };
  const header = slot_label ? { ...DIALOG_HEADER, context: slot_label } : DIALOG_HEADER;

  const on_create_click = () => {
    const now = new Date().toISOString();
    dispatch(create({
      _id: uuid_v4(),
      area_id: area._id,
      ...form.fields,
      created_at: now,
      updated_at: now,
    }));
    on_close();
  };

  return (
    <Flex class_name="dialog-generic-flex text-separator appointment-dialog">
      <ContentTitle config={header} />
      <Flex.Scrap class_name="form-scrap">
        <AppointmentFormFields
          item={form.item}
          data={data}
          conflict_messages={form.conflict_messages}
          warning_messages={form.warning_messages}
          on_string_change={form.on_string_change}
          on_start_change={form.on_start_change}
          on_specialty_change={form.on_specialty_change}
          hide_slot_fields={!!slot_label}
          create_actions={create_actions}
        />
      </Flex.Scrap>
      <Flex.Buttoms>
        <WButton variant="outlined" on_click={on_close} label={BUTTON_LABELS.CANCEL} />
        <WButton variant="contained" on_click={on_create_click} label={BUTTON_LABELS.CREATE} disabled={!form.can_save} />
      </Flex.Buttoms>
    </Flex>
  );
};

// controlled so the grid and the client page can open it pre-filled
const NewAppointmentDialog = ({ area, open, initial, slot_label, on_close }: NewAppointmentDialogProps) => (
  <Modal open={open} onClose={on_close}>
    <div>
      {open && <NewAppointmentContent area={area} initial={initial} slot_label={slot_label} on_close={on_close} />}
    </div>
  </Modal>
);

export { NewAppointmentDialog };
export type { AppointmentInitial };
