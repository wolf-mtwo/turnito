import { HasAdministrators } from './administrator.model';

export interface Area extends HasAdministrators {
  _id: string;
  name: string;
  description: string;
  image_id: string | null;
  banner_id?: string | null;
  phone?: string;
  enabled: boolean;
  group_id: string;
}

export interface AreaLicense {
  name: string;
  date: string;
}

export interface AreaLicenses {
  _id: string;
  name: string;
  expiration: string | null;
  licenses: AreaLicense[];
}
