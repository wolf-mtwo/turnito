export type ProductInOperationType = 'in' | 'out';

export interface ProductIn {
  _id: string;
  stock_id: string;
  operation_type: ProductInOperationType;
  description: string;
  amount: number;
  price_buy: number;
  price_sale: number;
  total: number;
  created: string;
}
