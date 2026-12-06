export interface Account {
  _id: string;
  email: string;
  username?: string;
  first_name?: string;
  last_name?: string;
  image_id: string | null;
  name?: string;
  settings?: AccountSettings;
}

export interface AccountSettings {
  areas: number;
  groups: number;
  projects: number;
}

export interface AuthSession extends Account {
  token: string;
}
