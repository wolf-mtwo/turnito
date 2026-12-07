export type ServiceStatus = 'enabled' | 'disabled';

export interface Service {
  _id: string;
  area_id: string;
  name: string;
  specialty_id: string;
  duration: number; // minutes
  price: number; // Bs (bolivianos)
  status: ServiceStatus;
  created_at: string;
  updated_at: string;
}
