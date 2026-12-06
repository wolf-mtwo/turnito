import { Customer } from './customer.model';

export type PaymentStatus = 'pending' | 'review' | 'paid';
export type ShippingStatus = 'pending' | 'sent' | 'delivered';

export interface OrderShipping {
  enabled: boolean;
  price: number;
  city: string;
}

export interface OrderClient extends Partial<Customer> {
  address?: string;
  city?: string;
  shipping?: OrderShipping;
}

// proof of payment the client sends from the market (order.otros.payment)
export interface OrderPayment {
  image_id: string;
  description: string;
}

export interface OrderAccount {
  _id: string;
  email?: string;
  username?: string;
}

export interface OrderProduct {
  product_id?: string;
  store_product_id?: string;
  name: string;
  amount: number;
  price: number;
  original?: number;
  type?: string;
  image_id?: string | null;
  available?: number;
  hidden?: boolean;
}

export interface OrderRetain {
  date: string | Date;
  total: number;
}

export interface Order {
  _id?: string;
  type: string;
  area_id: string;
  client?: OrderClient | null;
  account_id: string;
  account: OrderAccount;
  otros?: Record<string, any>;
  rooms?: any[];
  products: OrderProduct[];
  retains?: OrderRetain[];
  active: boolean;
  completed?: string | Date | null;
  coin_type: string;
  payment_type: string | null;
  ticket_type?: string | null;
  order_type?: string | null;
  // set by the server: pending -> review (proof sent) -> paid
  payment_status?: PaymentStatus;
  // null when the order has no shipping: pending -> sent -> delivered
  shipping_status?: ShippingStatus | null;
  shipping_proofs?: Partial<Record<'sent' | 'delivered', string>>;
  cancelled?: boolean;
  closed?: boolean;
  index?: number;
  // numeración de checkout (setting.order_index_counter), set by the server on creation
  order_index?: number;
  description?: string;
  created?: string;
  updated?: string;
}

const to_new_order = (overrides: Partial<Order> = {}): Order => ({
  type: 'sales',
  area_id: '',
  client: null,
  account_id: '',
  account: { _id: '' },
  otros: {},
  rooms: [],
  products: [],
  retains: [],
  active: true,
  completed: null,
  coin_type: 'cash',
  payment_type: 'receipt',
  ticket_type: null,
  order_type: null,
  index: 0,
  description: '',
  ...overrides,
});

export { to_new_order };
