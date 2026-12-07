export type ClientStatus = 'enabled' | 'disabled';

export interface Client {
  _id: string;
  area_id: string;
  name: string;
  phone?: string;
  email?: string;
  featured: boolean;
  status: ClientStatus;
  created_at: string;
  updated_at: string;
}
