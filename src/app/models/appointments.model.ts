export type AppointmentStatus = 'booked' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';

export interface Appointment {
  _id: string;
  area_id: string;
  client_id: string;
  collaborator_id: string;
  service_id: string;
  date: string; // 'YYYY-MM-DD' local
  start: number; // minutes from 00:00
  duration: number; // minutes, copied from the service when booked
  status: AppointmentStatus;
  notes?: string;
  list_price?: number; // service price when the cita was paid
  paid_price?: number; // amount actually charged
  paid_at?: string;
  created_at: string;
  updated_at: string;
}
