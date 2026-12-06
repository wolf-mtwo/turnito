export interface ProductSummary {
  score_average: number;
  sold_quantity: number;
}

export interface Product {
  _id: string;
  group_id: string;
  name: string;
  description: string;
  image_id: string | null;
  image_ids: string[];
  categories: string[];
  is_clothes: boolean;
  code: string;
  is_enabled: boolean;
  summary?: ProductSummary;
  updated?: string;
}
