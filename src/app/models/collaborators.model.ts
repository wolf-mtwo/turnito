export type CollaboratorStatus = 'enabled' | 'disabled';

export interface Collaborator {
  _id: string;
  area_id: string;
  name: string;
  phone?: string;
  email?: string;
  featured: boolean;
  status: CollaboratorStatus;
  created_at: string;
  updated_at: string;
}
