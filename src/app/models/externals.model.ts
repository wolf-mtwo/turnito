export interface ExternalShipping {
  phone?: string;
  full_name?: string;
  ci?: string;
  is_active?: boolean;
  address: string;
  city: string;
}

export interface External {
  _id: string;
  shipping: ExternalShipping[];
}
