import { toast } from 'generics/services/v4';
import market_service from 'app/api/market';
import { FavoriteRef } from 'app/market/models/favorite.model';
import { store } from 'store/index.store';
import actions from 'app/slices/market';

const get_account = () => (store.getState() as any).auth?.account;

const notify_error = (message: string) => {
  toast.api_danger({ response: { data: { message } } });
};

const load_favorites = async (): Promise<void> => {
  if (!get_account()?._id) {
    store.dispatch(actions.market_favorite.set_favorites([]));
    return;
  }

  try {
    const { data } = await market_service.favorites.find();
    store.dispatch(actions.market_favorite.set_favorites(data));
  } catch (error) {
    console.error('load favorites failed', error);
  }
};

const toggle_favorite = async (payload: FavoriteRef): Promise<void> => {
  if (!get_account()?._id) {
    notify_error('inicia sesión para guardar favoritos');
    return;
  }

  try {
    const { data } = await market_service.favorites.toggle(payload.product_id);
    store.dispatch(actions.market_favorite.set_favorites(data));
  } catch (error: any) {
    notify_error(error.message);
  }
};

export { load_favorites, toggle_favorite };
