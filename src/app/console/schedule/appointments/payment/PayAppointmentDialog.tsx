import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Modal } from '@mui/material';

import { BUTTON_LABELS } from 'components/generics/v2';
import { Flex } from 'components/grids/v5';
import { ContentTitle } from 'components/titles/v3';
import { WButton } from 'components/forms/v3';
import { WTextField } from 'components/forms/v4';
import { Appointment } from 'app/models/appointments.model';
import { edit } from 'app/slices/schedule/appointments.slice';

import { format_price, format_price_change, format_time_range } from '../../appointment.functions';
import { ScheduleData } from '../../use_schedule_data';

import './PayAppointmentDialog.scss';

interface PayAppointmentDialogProps {
  appointment: Appointment | null;
  data: ScheduleData;
  on_close: () => void;
}

interface PayAppointmentContentProps {
  appointment: Appointment;
  data: ScheduleData;
  on_close: () => void;
}

const DIALOG_HEADER = {
  context: 'Citas',
  title: 'Registrar pago',
};

const PayAppointmentContent = ({ appointment, data, on_close }: PayAppointmentContentProps) => {
  const dispatch = useDispatch();
  const service = data.service_map.get(appointment.service_id);
  // keep the price from the first payment, so editing a payment compares against the same base
  const list_price = appointment.list_price ?? service?.price ?? 0;
  const [price, set_price] = useState(String(appointment.paid_price ?? list_price));

  const paid_price = Number(price);
  const is_valid = price.trim() !== '' && Number.isFinite(paid_price) && paid_price >= 0;
  const change = is_valid ? format_price_change(list_price, paid_price) : '';

  const on_price_change = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    set_price(event.target.value);
  };

  const on_pay_click = () => {
    const now = new Date().toISOString();
    dispatch(edit({
      ...appointment,
      list_price,
      paid_price,
      paid_at: now,
      status: 'completed',
      updated_at: now,
    }));
    on_close();
  };

  return (
    <Flex class_name="dialog-generic-flex text-separator pay-appointment-dialog">
      <ContentTitle config={DIALOG_HEADER} />
      <Flex.Scrap class_name="form-scrap">
        <div className="pay-summary">
          <span className="pay-client">{data.client_map.get(appointment.client_id)?.name || '—'}</span>
          <span>{`${service?.name || '—'} · ${format_time_range(appointment)}`}</span>
          <span>{`Precio del servicio: ${format_price(list_price)}`}</span>
        </div>
        <WTextField name="paid_price" label="Monto a cobrar" type="number" value={price} on_change={on_price_change} />
        {change && <span className="pay-change">{`${format_price(paid_price)} ${change}`}</span>}
      </Flex.Scrap>
      <Flex.Buttoms>
        <WButton variant="outlined" on_click={on_close} label={BUTTON_LABELS.CANCEL} />
        <WButton variant="contained" on_click={on_pay_click} label="Pagar" disabled={!is_valid} />
      </Flex.Buttoms>
    </Flex>
  );
};

const PayAppointmentDialog = ({ appointment, data, on_close }: PayAppointmentDialogProps) => (
  <Modal open={!!appointment} onClose={on_close}>
    <div>
      {appointment && <PayAppointmentContent key={appointment._id} appointment={appointment} data={data} on_close={on_close} />}
    </div>
  </Modal>
);

export { PayAppointmentDialog };
