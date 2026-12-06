export interface Offer {
  _id: string;
  area_id: string;
  name: string;
  description: string;
  banner_id: string | null;
  is_active: boolean;
}
