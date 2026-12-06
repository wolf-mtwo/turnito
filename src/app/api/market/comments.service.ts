import { BASE_PATH } from 'generics/constants';
import { common } from 'generics/services/v4';
import { MarketComment } from 'app/market/models/comment.model';
import { ProductSummary } from 'app/models/products.model';

const PATH = (product_id: string) => `${BASE_PATH.APP}/market/v1/products/${product_id}/comments`;

interface CommentCreated {
  comment: MarketComment;
  summary: ProductSummary;
}

const find_by_product = (product_id: string) => {
  if (!product_id) {
    throw new Error('product_id is undefined');
  }

  return common.get_session().get<MarketComment[]>(PATH(product_id));
};

const create = (product_id: string, body: string, score: number) => {
  if (!product_id) {
    throw new Error('product_id is undefined');
  }

  return common.get_session().post<CommentCreated>(PATH(product_id), { body, score });
};

export default { find_by_product, create };
