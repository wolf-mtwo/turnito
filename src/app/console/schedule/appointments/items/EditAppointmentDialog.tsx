import React from 'react';
import { useDispatch } from 'react-redux';
import { Modal } from '@mui/material';

import { BUTTON_LABELS, RemoveDialog } from 'components/generics/v2';
import { Flex } from 'components/grids/v5';
import { ContentTitle } from 'components/titles/v3';
import { WButton } from 'components/forms/v3';
import { Appointment, AppointmentStatus } from 'app/models/appointments.model';
import { edit, remove } from 'app/slices/schedule/appointments.slice';

import { use_schedule_data } from '../../use_schedule_data';
import { AppointmentFormFields } from './AppointmentFormFields';
import { use_appointment_form } from './appointment.form';

interface EditAppointmentDialogProps {
  appointment: Appointment | null;
  on_close: () => void;
}

interface EditAppointmentContentProps {
  appointment: Appointment;
  on_close: () => void;
}

const DIALOG_HEADER = {
  context: 'Citas',
  title: 'Editar cita',
};

const EditAppointmentContent = ({ appointment, on_close }: EditAppointmentContentProps) => {
  const dispatch = useDispatch();
  const data = use_schedule_data(appointment.area_id);
  const form = use_appointment_form(data, appointment);

  const save = (status?: AppointmentStatus) => {
    dispatch(edit({
      ...appointment,
      ...form.fields,
      status: status || form.fields.status,
      updated_at: new Date().toISOString(),
    }));
    on_close();
  };

  const on_update_click = () => {
    save();
  };

  const on_confirm_click = () => {
    save('confirmed');
  };

  const on_complete_click = () => {
    save('completed');
  };

  // cancelling frees the slot, so it never conflicts
  const on_cancel_appointment_click = () => {
    dispatch(edit({ ...appointment, status: 'cancelled', updated_at: new Date().toISOString() }));
    on_close();
  };

  const on_remove = () => {
    dispatch(remove({ _id: appointment._id }));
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
        <WButton variant="outlined" on_click={on_confirm_click} label="Confirmar" disabled={!form.can_save} />
        <WButton variant="outlined" on_click={on_complete_click} label="Completar" disabled={!form.can_save} />
        <WButton variant="outlined" on_click={on_cancel_appointment_click} label="Cancelar cita" />
      </Flex.Buttoms>
      <Flex.Buttoms>
        <RemoveDialog label={BUTTON_LABELS.REMOVE} on_click={on_remove} />
        <WButton variant="outlined" on_click={on_close} label={BUTTON_LABELS.CANCEL} />
        <WButton variant="contained" on_click={on_update_click} label={BUTTON_LABELS.UPDATE} disabled={!form.can_save} />
      </Flex.Buttoms>
    </Flex>
  );
};

const EditAppointmentDialog = ({ appointment, on_close }: EditAppointmentDialogProps) => (
  <Modal open={!!appointment} onClose={on_close}>
    <div>
      {appointment && <EditAppointmentContent key={appointment._id} appointment={appointment} on_close={on_close} />}
    </div>
  </Modal>
);

export { EditAppointmentDialog };
