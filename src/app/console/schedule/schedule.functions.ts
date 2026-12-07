import { DAY_NAMES, WEEK_ORDER } from './constants';

interface WeekDay {
  key: string;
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

export { build_week_days, build_time_slots };
export type { WeekDay, TimeSlot };
