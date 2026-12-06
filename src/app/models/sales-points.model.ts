export interface SalesPoint {
  _id: string;
  area_id: string;
  name: string;
  description: string;
  image_id: string | null;
  accounts: string[];
}
