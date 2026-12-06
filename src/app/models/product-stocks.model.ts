import { Product } from './products.model';

export interface ProductStock {
  _id: string;
  product_id: string;
  area_id: string;
  location?: string;
  price_buy: number;
  price_sale: number;
  amount: number;
  min: number;
  max: number;
  is_enabled: boolean;
  updated?: string;
}

export interface ProductStockWithProduct {
  product: Product;
  product_stock: ProductStock;
}

export interface ProductStockRow extends ProductStockWithProduct {
  _id: string;
}
