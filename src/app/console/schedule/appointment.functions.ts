import { Appointment, AppointmentStatus } from 'app/models/appointments.model';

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
};
export type { AppointmentConflicts };
