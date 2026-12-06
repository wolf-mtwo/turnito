import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';

import { toast } from 'generics/services/v4';
import { BUTTON_LABELS, RemoveDialog } from 'components/generics/v2';
import { ContentTitle } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { useFormReducer } from 'generics/functions/forms/v2';
import { useCrudNavigation } from 'generics/functions/crud/v1';
import { WButton } from 'components/forms/v3';
import stock_service from 'app/api/sales/v2';
import { Area } from 'administrator/models/area.model';
import { Product } from 'app/models/products.model';
import { ProductStock } from 'app/models/product-stocks.model';

import { ProductStockDetail } from './tabs/ProductStockDetail';
import { DEFAULT_PRODUCT_STOCK } from '../product.constants';
import { service, ITEM_HEADER, ROUTE } from '../constants';
import { ProductStockCurtain } from './ProductStockCurtain';
import { ProductDetail } from './ProductDetail';

const with_image_ids = (data: Partial<Product>): Partial<Product> => ({
  ...data,
  image_ids: data.image_id
    ? [data.image_id, ...(data.image_ids || []).filter((image_id) => image_id !== data.image_id)]
    : (data.image_ids || []),
});

interface GItemProps {
  area: Area;
}

const GItem = ({ area }: GItemProps) => {
  const { _id } = useParams();
  const navigate = useNavigate();
  const [item, set_item] = useState<Product | null>(null);
  const [has_stock, set_has_stock] = useState(false);
  const [current, set_current] = useState<ProductStock | null>(null);
  const { on_remove } = useCrudNavigation<Product>(service, ROUTE.LIST, _id);
  const {
    item: stock_item,
    set_item: set_stock_item,
    on_number_change,
    on_string_change,
    on_checkbox_change,
  } = useFormReducer<Partial<ProductStock>>({});
  const {
    item: product_item,
    set_item: set_product_item,
    on_string_change: on_product_string_change,
    on_image_change,
    on_images_change,
    on_checkbox_change: on_product_checkbox_change,
  } = useFormReducer<Partial<Product>>({});

  const on_categories_change = (_ids: string[]) => {
    set_product_item({ ...product_item, categories: _ids });
  };

  const on_enable = () => {
    stock_service.product_stocks.create({
      product_id: _id,
      area_id: area._id,
      ...DEFAULT_PRODUCT_STOCK,
    })
    .then(() => stock_service.product_stocks.find_v1({ area_id: area._id, product_id: _id }))
    .then(({ data }) => {
      set_has_stock(true);
      set_current(data[0] ?? null);
      set_stock_item(data[0] ?? {});
    })
    .catch(toast.api_danger);
  };

  const on_update = () => {
    const stock_request = current
      ? stock_service.product_stocks.update(current._id, stock_item)
      : Promise.resolve(null);

    Promise.all([service.update(_id as string, product_item), stock_request])
    .then(() => {
      navigate(ROUTE.LIST);
    })
    .catch(toast.api_danger);
  };

  const on_cancel = () => {
    if (item) set_product_item(with_image_ids(item));
    set_stock_item(current ?? {});
  };

  const on_remove_stock = () => {
    if (!current) return;

    stock_service.product_stocks.remove(current._id)
    .then(() => {
      set_has_stock(false);
      set_current(null);
      set_stock_item({});
    })
    .catch(toast.api_danger);
  };

  useEffect(() => {
    service.get_by_id(_id as string)
    .then(({ data }) => {
      set_item(data);
      set_product_item(with_image_ids(data));
    })
    .catch(toast.api_danger);
  }, [_id, set_product_item]);

  useEffect(() => {
    stock_service.product_stocks.find_v1({ area_id: area._id, product_id: _id })
    .then(({ data }) => {
      set_has_stock(data.length > 0);
      set_current(data[0] ?? null);
      set_stock_item(data[0] ?? {});
    })
    .catch(toast.api_danger);
  }, [area, _id, set_stock_item]);

  if (!item) return null;

  return (
    <Flex class_name="text-separator">
      <ContentTitle config={ITEM_HEADER} />
      <Flex.Item>
        <Flex.Content>
          <ProductDetail
            item={product_item}
            on_string_change={on_product_string_change}
            on_checkbox_change={on_product_checkbox_change}
            on_image_change={on_image_change}
            on_images_change={on_images_change}
            on_categories_change={on_categories_change}
          />
          <ProductStockCurtain active={!has_stock} label="Habilitar este producto para esta sucursal" on_enable={on_enable}>
            <ProductStockDetail stock_item={stock_item} on_number_change={on_number_change} on_string_change={on_string_change} on_checkbox_change={on_checkbox_change} />
          </ProductStockCurtain>
        </Flex.Content>
        <Flex.Buttoms>
          <RemoveDialog
            label="ELIMINAR PRODUCTO"
            message="¿Estas seguro que quieres eliminar este producto? Se eliminará de todas las sucursales."
            on_click={on_remove}
          />
          <RemoveDialog
            label="ELIMINAR PRODUCTO DE ESTA SUCURSAL"
            message="¿Estas seguro que quieres eliminar este producto solo de esta sucursal?"
            on_click={on_remove_stock}
            disabled={!has_stock}
          />
          <WButton variant="outlined" on_click={on_cancel} label={BUTTON_LABELS.CANCEL} />
          <WButton variant="contained" on_click={on_update} label={BUTTON_LABELS.UPDATE} />
        </Flex.Buttoms>
      </Flex.Item>
    </Flex>
  );
};

export { GItem };
