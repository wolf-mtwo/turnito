import { Order, PaymentStatus, ShippingStatus } from './order.model';

// Same rules as server-accounts billings/utils/order-status.ts. Orders saved before the statuses
// existed derive theirs from the proof of payment and the checkout.

const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  pending: 'Pendiente',
  review: 'En revisión',
  paid: 'Pagado',
};

const SHIPPING_STATUS_LABELS: Record<ShippingStatus, string> = {
  pending: 'Por enviar',
  sent: 'Enviado',
  delivered: 'Entregado',
};

const has_shipping = (order: Order): boolean => (
  order.order_type === 'market' && !!order.client?.shipping?.enabled
);

const to_payment_status = (order: Order): PaymentStatus => {
  if (order.payment_status) return order.payment_status;
  if (order.completed && !order.cancelled) return 'paid';
  return order.otros?.payment ? 'review' : 'pending';
};

const to_shipping_status = (order: Order): ShippingStatus | null => (
  has_shipping(order) ? (order.shipping_status ?? 'pending') : null
);

const is_closed = (order: Order): boolean => order.active === false || !!order.cancelled;

export {
  PAYMENT_STATUS_LABELS,
  SHIPPING_STATUS_LABELS,
  has_shipping,
  to_payment_status,
  to_shipping_status,
  is_closed,
};
