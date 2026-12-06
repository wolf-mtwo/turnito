import orders_api from 'billings/api/orders.service';
import { toast } from 'generics/services/v4';
import { Order, OrderClient } from 'app/models/order.model';
import {
  CartItem, CartShipping, clamp_quantity, sanitize_item,
} from 'app/market/models/cart.model';
import { to_market_order, to_order_product } from 'app/market/models/order.model';
import { with_shipping_product } from 'app/market/models/shipping.model';
import { store } from 'store/index.store';
import actions from 'app/slices/market';

// Every cart request runs one after another: each one reads the state the previous one
// left behind, so quick clicks never overwrite each other or create two orders for one area.
let queue: Promise<unknown> = Promise.resolve();

const enqueue = <T>(task: () => Promise<T>): Promise<T> => {
  const run = queue.then(task);
  queue = run.catch(() => undefined);
  return run;
};

const get_state = (): any => store.getState();

const notify_error = (error: any) => {
  toast.api_danger(error?.response ? error : { response: { data: { message: error?.message } } });
};

const mutate = (task: () => Promise<void>): Promise<void> => {
  store.dispatch(actions.market_cart.set_saving(1));
  return enqueue(async () => {
    try {
      await task();
    } catch (error) {
      notify_error(error);
    } finally {
      store.dispatch(actions.market_cart.set_saving(-1));
    }
  });
};

const require_account = (state: any) => {
  const account = state.auth?.account;
  if (!account?._id) {
    throw new Error('inicia sesión para usar el carrito');
  }
  return account;
};

const updated_time = (order: Order): number => new Date(order.updated || order.created || 0).getTime();

const latest_by_area = (orders: Order[]): Order[] => {
  const by_area = new Map<string, Order>();
  orders.forEach((order) => {
    const current = by_area.get(order.area_id);
    if (!current || updated_time(order) > updated_time(current)) {
      by_area.set(order.area_id, order);
    }
  });
  return Array.from(by_area.values());
};

const area_items = (state: any, area_id: string): CartItem[] => (
  (state.market_cart.items as CartItem[]).filter((item) => item.area_id === area_id)
);

const save_area = async (area_id: string, items: CartItem[]) => {
  const state = get_state();
  const order = (state.market_cart.orders as Order[]).find((entry) => entry.area_id === area_id);

  if (order?._id) {
    const products = items.map(to_order_product);
    const next_products = with_shipping_product(products, order.client?.shipping);
    const { data } = await orders_api.update(order._id, items.length ? { products: next_products } : { products, active: false });
    store.dispatch(actions.market_cart.upsert_order(data));
    return;
  }

  if (!items.length) return;

  const account = require_account(state);
  const { data } = await orders_api.create(to_market_order(area_id, items, account, state.market_cart.shipping));
  store.dispatch(actions.market_cart.upsert_order(data));
};

const load_cart = (): Promise<void> => enqueue(async () => {
  const account = get_state().auth?.account;
  if (!account?._id) {
    store.dispatch(actions.market_cart.reset());
    return;
  }

  store.dispatch(actions.market_cart.set_loading(true));
  try {
    const { data } = await orders_api.find({ account_id: account._id, order_type: 'market' });
    if (get_state().auth?.account?._id === account._id) {
      // orders already paid (proof attached) are no longer part of the cart
      const carts = (data || []).filter((order: Order) => order.active !== false && !order.otros?.payment);
      store.dispatch(actions.market_cart.set_orders(latest_by_area(carts)));
    }
  } catch (error) {
    notify_error(error);
  } finally {
    store.dispatch(actions.market_cart.set_loading(false));
  }
});

const add_item = (item: CartItem): Promise<void> => mutate(async () => {
  require_account(get_state());
  const current = area_items(get_state(), item.area_id);
  const existing = current.find((entry) => entry.product_stock_id === item.product_stock_id);
  const next = existing
    ? current.map((entry) => (entry === existing
      ? { ...entry, available: item.available, quantity: clamp_quantity(entry.quantity + item.quantity) }
      : entry))
    : [...current, sanitize_item(item)];

  await save_area(item.area_id, next);
});

const set_quantity = (product_stock_id: string, quantity: number): Promise<void> => (
  mutate(async () => {
    const item = (get_state().market_cart.items as CartItem[]).find((entry) => entry.product_stock_id === product_stock_id);
    if (!item) return;

    const next_quantity = clamp_quantity(quantity);
    if (next_quantity === item.quantity) return;

    const next = area_items(get_state(), item.area_id).map((entry) => (
      entry.product_stock_id === product_stock_id ? { ...entry, quantity: next_quantity } : entry
    ));
    await save_area(item.area_id, next);
  })
);

const remove_item = (product_stock_id: string): Promise<void> => (
  mutate(async () => {
    const item = (get_state().market_cart.items as CartItem[]).find((entry) => entry.product_stock_id === product_stock_id);
    if (!item) return;

    const next = area_items(get_state(), item.area_id).filter((entry) => entry.product_stock_id !== product_stock_id);
    await save_area(item.area_id, next);
  })
);

const set_shipping = (shipping: CartShipping): Promise<void> => (
  mutate(async () => {
    const orders: Order[] = get_state().market_cart.orders;
    const saved = await Promise.all(orders.map(async (order) => {
      const { data } = await orders_api.update(order._id as string, { otros: { ...(order.otros || {}), shipping } });
      return data;
    }));
    saved.forEach((order) => store.dispatch(actions.market_cart.upsert_order(order)));
  })
);

// The client and the shipping choice go on the order client; the charge itself is a hidden product.
const save_shipping = (area_id: string, client: OrderClient): Promise<void> => (
  mutate(async () => {
    const order = (get_state().market_cart.orders as Order[]).find((entry) => entry.area_id === area_id);
    if (!order?._id) return;

    const products = with_shipping_product(order.products || [], client.shipping);
    const { data } = await orders_api.update(order._id, { client, products });
    store.dispatch(actions.market_cart.upsert_order(data));
  })
);

// Sends the payment order for one outlet; on success that outlet leaves the cart. Resolves to false on failure.
const pay_area = (order: Order): Promise<boolean> => {
  store.dispatch(actions.market_cart.set_saving(1));
  return enqueue(async () => {
    try {
      await orders_api.create(order);
    } catch (error) {
      notify_error(error);
      store.dispatch(actions.market_cart.set_saving(-1));
      return false;
    }

    try {
      const cart_order = (get_state().market_cart.orders as Order[]).find((entry) => entry.area_id === order.area_id);
      if (cart_order?._id) {
        const { data } = await orders_api.update(cart_order._id, { products: [], active: false });
        store.dispatch(actions.market_cart.upsert_order(data));
      }
    } catch (error) {
      notify_error(error);
    } finally {
      store.dispatch(actions.market_cart.set_saving(-1));
    }
    return true;
  });
};

// Logged in -> API cart (/cart). Guest -> localStorage cart (/cart-offline).
const add_to_cart = async (item: CartItem): Promise<void> => {
  if (get_state().auth?.account?._id) {
    await add_item(item);
    return;
  }
  store.dispatch(actions.market_cart_offline.add_item(item));
};

export { load_cart, add_item, set_quantity, remove_item, set_shipping, save_shipping, pay_area, add_to_cart };
