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

import { use_schedule_data } from '../../use_schedule_data';
import { AppointmentFormFields } from './AppointmentFormFields';
import { AppointmentForm, INITIAL_FORM, use_appointment_form } from './appointment.form';

type AppointmentInitial = Pick<AppointmentForm, 'date' | 'start' | 'client_id'>;

interface NewAppointmentDialogProps {
  area: Area;
  open: boolean;
  initial?: AppointmentInitial;
  on_close: () => void;
}

interface NewAppointmentContentProps {
  area: Area;
  initial?: AppointmentInitial;
  on_close: () => void;
}

const DIALOG_HEADER = {
  context: 'Citas',
  title: 'Nueva cita',
};

const NewAppointmentContent = ({ area, initial, on_close }: NewAppointmentContentProps) => {
  const dispatch = useDispatch();
  const data = use_schedule_data(area._id);
  const form = use_appointment_form(data, { ...INITIAL_FORM, ...initial });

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
      <ContentTitle config={DIALOG_HEADER} />
      <Flex.Scrap class_name="form-scrap">
        <AppointmentFormFields
          item={form.item}
          data={data}
          conflict_messages={form.conflict_messages}
          warning_messages={form.warning_messages}
          on_string_change={form.on_string_change}
          on_start_change={form.on_start_change}
          on_specialty_change={form.on_specialty_change}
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
const NewAppointmentDialog = ({ area, open, initial, on_close }: NewAppointmentDialogProps) => (
  <Modal open={open} onClose={on_close}>
    <div>
      {open && <NewAppointmentContent area={area} initial={initial} on_close={on_close} />}
    </div>
  </Modal>
);

export { NewAppointmentDialog };
export type { AppointmentInitial };
