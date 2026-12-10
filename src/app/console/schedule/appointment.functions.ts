import { Appointment, AppointmentStatus } from 'app/models/appointments.model';

import { Service } from 'app/models/services.model';

import { CURRENCY } from '../services/constants';
import { format_minutes, to_date_key } from './schedule.functions';

type ChipColor = 'default' | 'info' | 'success' | 'error' | 'warning';

const STATUS_CHIP: Record<AppointmentStatus, { label: string; color: ChipColor }> = {
  booked: { label: 'Reservada', color: 'default' },
  confirmed: { label: 'Confirmada', color: 'default' },
  completed: { label: 'Completada', color: 'default' },
  cancelled: { label: 'Cancelada', color: 'default' },
  no_show: { label: 'No asistió', color: 'default' },
};

const STATUS_OPTIONS = (Object.keys(STATUS_CHIP) as AppointmentStatus[])
.map((status) => ({ value: status, label: STATUS_CHIP[status].label }));

type TimeRange = Pick<Appointment, 'date' | 'start' | 'duration'>;

// cancelled and no show citas do not block time
const is_active = (appointment: Pick<Appointment, 'status'>) => (
  appointment.status !== 'cancelled' && appointment.status !== 'no_show'
);

const get_end = (appointment: TimeRange) => appointment.start + appointment.duration;

const overlaps = (a: TimeRange, b: TimeRange) => (
  a.date === b.date && a.start < get_end(b) && b.start < get_end(a)
);

const format_time_range = (appointment: TimeRange) => (
  `${format_minutes(appointment.start)} - ${format_minutes(get_end(appointment))}`
);

interface AppointmentConflicts {
  collaborator?: Appointment;
  client?: Appointment;
}

const find_conflicts = (candidate: Partial<Appointment>, appointments: Appointment[]): AppointmentConflicts => {
  const { date, start, duration } = candidate;
  if (!date || start === undefined || !duration || (candidate.status && !is_active(candidate as Appointment))) {
    return {};
  }
  const range = { date, start, duration };
  const others = appointments.filter((item) => item._id !== candidate._id && is_active(item) && overlaps(item, range));
  return {
    collaborator: candidate.collaborator_id ? others.find((item) => item.collaborator_id === candidate.collaborator_id) : undefined,
    client: candidate.client_id ? others.find((item) => item.client_id === candidate.client_id) : undefined,
  };
};

const appointments_in_slot = (date: string, slot_start: number, gap: number, appointments: Appointment[]) => (
  appointments.filter((item) => is_active(item) && overlaps(item, { date, start: slot_start, duration: gap }))
);

const sort_by_time = (a: Appointment, b: Appointment) => (
  a.date.localeCompare(b.date) || (a.start - b.start)
);

const now_minutes = (now: Date = new Date()) => (now.getHours() * 60) + now.getMinutes();

// upcoming: active citas that have not ended yet
const is_upcoming = (appointment: Appointment, now: Date = new Date()) => {
  const today = to_date_key(now);
  if (!is_active(appointment) || appointment.date < today) return false;
  return appointment.date > today || get_end(appointment) > now_minutes(now);
};

// whole current day counts, so today's earlier appointments stay listed
const is_from_today = (appointment: Appointment, now: Date = new Date()) => (
  is_active(appointment) && appointment.date >= to_date_key(now)
);

const format_date = (date: string) => {
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
};

const PRICE_FORMAT = new Intl.NumberFormat('es-BO', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

const format_price = (price: number) => `${CURRENCY} ${PRICE_FORMAT.format(price || 0)}`;

const is_paid = (appointment: Pick<Appointment, 'paid_price'>) => typeof appointment.paid_price === 'number';

// whole percent difference of the charged amount against the list price
const price_change_percent = (list_price: number, paid_price: number) => (
  list_price > 0 ? Math.round(((paid_price - list_price) / list_price) * 100) : 0
);

const format_price_change = (list_price: number, paid_price: number) => {
  const percent = price_change_percent(list_price, paid_price);
  if (percent === 0) return '';
  return percent > 0 ? `(+${percent}%)` : `(${percent}%)`;
};

// e.g. "Bs 95 (-5%)", empty when the cita is not paid
const format_payment = (appointment: Appointment) => {
  if (!is_paid(appointment)) return '';
  const paid_price = appointment.paid_price as number;
  const change = format_price_change(appointment.list_price ?? paid_price, paid_price);
  return change ? `${format_price(paid_price)} ${change}` : format_price(paid_price);
};

interface AppointmentTotals {
  total: number;
  completed: number;
  paid: number;
  collected: number;
  discount: number;
}

const summarize_appointments = (appointments: Appointment[]): AppointmentTotals => (
  appointments.reduce((totals, item) => {
    const paid = is_paid(item);
    const paid_price = item.paid_price || 0;
    return {
      total: totals.total + 1,
      completed: totals.completed + (item.status === 'completed' ? 1 : 0),
      paid: totals.paid + (paid ? 1 : 0),
      collected: totals.collected + paid_price,
      discount: totals.discount + (paid ? (item.list_price ?? paid_price) - paid_price : 0),
    };
  }, { total: 0, completed: 0, paid: 0, collected: 0, discount: 0 })
);

// what a completed cita brought in: the charged amount, or the service price if it was never paid
const appointment_income = (appointment: Appointment, service?: Service) => (
  is_paid(appointment) ? appointment.paid_price as number : service?.price || 0
);

export {
  STATUS_CHIP,
  STATUS_OPTIONS,
  is_active,
  is_upcoming,
  is_from_today,
  get_end,
  overlaps,
  find_conflicts,
  appointments_in_slot,
  sort_by_time,
  format_time_range,
  format_date,
  format_price,
  format_price_change,
  format_payment,
  is_paid,
  summarize_appointments,
  appointment_income,
};
export type { AppointmentConflicts, AppointmentTotals };
