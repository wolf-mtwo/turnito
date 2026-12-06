import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { FavoriteRef } from 'app/market/models/favorite.model';

const PATH = `${BASE_PATH.APP}/market/v1/favorites`;

const find = () => common.get_session().get<FavoriteRef[]>(PATH);

const toggle = (product_id: string) => {
  if (!product_id) {
    throw new Error('product_id is undefined');
  }

  return common.get_session().post<FavoriteRef[]>(PATH, { product_id });
};

export default { find, toggle };
