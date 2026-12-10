import React, { useState } from 'react';
import { Modal } from '@mui/material';

import { BUTTON_LABELS } from 'components/generics/v2';
import { Flex } from 'components/grids/v5';
import { ContentTitle } from 'components/titles/v3';
import { WButton } from 'components/forms/v3';
import { Appointment } from 'app/models/appointments.model';

import { AppointmentList } from '../appointments/list/AppointmentList';
import { PayAppointmentDialog } from '../appointments/payment/PayAppointmentDialog';
import { ScheduleData } from '../use_schedule_data';

interface SlotAppointmentsDialogProps {
  open: boolean;
  label: string;
  appointments: Appointment[];
  data: ScheduleData;
  on_select: (item: Appointment) => void;
  on_new: () => void;
  on_close: () => void;
}

const SlotAppointmentsDialog = ({ open, label, appointments, data, on_select, on_new, on_close }: SlotAppointmentsDialogProps) => {
  const [paying, set_paying] = useState<Appointment | null>(null);

  const on_pay = (item: Appointment) => {
    set_paying(item);
  };

  const on_pay_close = () => {
    set_paying(null);
  };

  return (
    <>
      <Modal open={open} onClose={on_close}>
        <Flex class_name="dialog-generic-flex text-separator appointment-dialog slot-appointments-dialog">
          <ContentTitle config={{ context: 'Citas', title: label }} />
          <Flex.Scrap class_name="form-scrap">
            <AppointmentList
              items={appointments}
              data={data}
              hide_columns={['date', 'service', 'payment']}
              on_select={on_select}
              on_edit={on_select}
              on_pay={on_pay}
            />
          </Flex.Scrap>
          <Flex.Buttoms>
            <WButton variant="outlined" on_click={on_close} label={BUTTON_LABELS.CANCEL} />
            <WButton variant="contained" on_click={on_new} label="Nueva cita aquí" />
          </Flex.Buttoms>
        </Flex>
      </Modal>
      <PayAppointmentDialog appointment={paying} data={data} on_close={on_pay_close} />
    </>
  );
};

export { SlotAppointmentsDialog };
