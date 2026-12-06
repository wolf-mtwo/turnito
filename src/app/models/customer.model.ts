export interface Customer {
  _id: string;
  customer_index: string;
  customer_name: string;
  is_person: boolean;
  first_name?: string;
  last_name?: string;
  company_name?: string;
  email?: string;
  phone?: string;
  apps?: {
    guests?: {
      authorized: boolean;
      notification: boolean;
    };
  };
}
