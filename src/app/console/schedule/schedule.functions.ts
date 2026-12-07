import { DAY_NAMES, MONTH_NAMES, WEEK_ORDER } from './constants';

interface WeekDay {
  key: string;
  date: string; // 'YYYY-MM-DD' local
  label: string;
  is_today: boolean;
}

interface TimeSlot {
  key: number;
  label: string;
}

const MINUTES_PER_DAY = 24 * 60;

const pad = (value: number) => String(value).padStart(2, '0');

const parse_hour = (hour: string): number => {
  const [hours = 0, minutes = 0] = hour.split(':').map(Number);
  return (hours * 60) + minutes;
};

const format_minutes = (total: number): string => {
  const minutes = total % MINUTES_PER_DAY;
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
};

// local date, toISOString would shift the day on negative UTC offsets
const to_date_key = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const from_date_key = (key: string) => {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
};

const is_same_day = (a: Date, b: Date) => (
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
);

// week_offset: 0 = current week, 1 = next week
const build_week_days = (work_days: number[], week_offset = 0, today: Date = new Date()): WeekDay[] => {
  const monday = new Date(today);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7) + (week_offset * 7));

  return WEEK_ORDER
  .filter((day) => work_days.includes(day))
  .map((day) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + ((day + 6) % 7));
    return {
      key: date.toISOString(),
      date: to_date_key(date),
      label: `${DAY_NAMES[day]} ${date.getDate()}`,
      is_today: is_same_day(date, today),
    };
  });
};

const build_time_slots = (start_hour: string, gap: number, day_hours: number): TimeSlot[] => {
  if (!gap || gap <= 0 || !day_hours || day_hours <= 0) {
    return [];
  }
  const start = parse_hour(start_hour);
  const end = start + (day_hours * 60);
  const slots: TimeSlot[] = [];
  for (let minute = start; minute < end; minute += gap) {
    slots.push({ key: minute, label: `${format_minutes(minute)} - ${format_minutes(Math.min(minute + gap, end))}` });
  }
  return slots;
};

const format_day = (date: Date, with_year: boolean) => (
  `${date.getDate()} ${MONTH_NAMES[date.getMonth()]}${with_year ? ` ${date.getFullYear()}` : ''}`
);

// '12 Dic - 24 Dic', adds the year on both ends when the range crosses it
const format_range = (week_days: WeekDay[]): string => {
  if (week_days.length === 0) {
    return '';
  }
  const first = from_date_key(week_days[0].date);
  const last = from_date_key(week_days[week_days.length - 1].date);
  const with_year = first.getFullYear() !== last.getFullYear();
  return `${format_day(first, with_year)} - ${format_day(last, with_year)}`;
};

export {
  build_week_days,
  build_time_slots,
  format_range,
  format_minutes,
  parse_hour,
  to_date_key,
  from_date_key,
};
export type { WeekDay, TimeSlot };
