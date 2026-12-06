import React from 'react';
import { useNavigate } from 'react-router';
import { Checkbox, FormControlLabel } from '@mui/material';

import { toast } from 'generics/services/v4';
import { MultiSelect as V2MultiSelect } from 'components/forms/v2';
import { BUTTON_LABELS } from 'components/generics/v2';
import { ContentTitle } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { useFormReducer } from 'generics/functions/forms/v2';
import { useCrudNavigation } from 'generics/functions/crud/v1';
import { UImage, UImages } from 'components/images/v3';
import { WButton, WTextField } from 'components/forms/v3';
import stock_service from 'app/api/sales/v2';
import { Area } from 'administrator/models/area.model';
import { Product } from 'app/models/products.model';
import { generate_code } from 'generics/functions/basics';

import { DEFAULT_PRODUCT_STOCK } from '../product.constants';
import { service, ITEM_HEADER, ROUTE } from '../constants';
import { NewProductMockup } from './NewProductMockup';

interface GItemProps {
  area: Area;
}

const Edit = ({ area }: GItemProps) => {
  const navigate = useNavigate();
  const {
    item,
    set_item,
    on_string_change,
    on_image_change,
    on_images_change,
    on_checkbox_change,
  } = useFormReducer<Partial<Product>>({
    group_id: area.group_id,
    name: '',
    description: '',
    code: generate_code(),
    image_ids: [],
    categories: [],
    is_clothes: false,
    is_enabled: true,
  });
  const { on_cancel } = useCrudNavigation<Product>(service, ROUTE.LIST);

  const on_save = () => {
    service.create({ ...item })
    .then(({ data }) => (
      stock_service.product_stocks.create({
        product_id: data._id,
        area_id: area._id,
        ...DEFAULT_PRODUCT_STOCK,
      })
      .then(() => data)
    ))
    .then((data) => {
      navigate(`${ROUTE.LIST}/${data._id}`);
    })
    .catch(toast.api_danger);
  };

  const on_categories_change = (_ids: string[]) => {
    set_item({ ...item, categories: _ids });
  };

  const render_buttons = () => (
    <>
      <WButton variant="outlined" on_click={on_cancel} label="Cancelar" />
      <WButton variant="contained" on_click={on_save} label={BUTTON_LABELS.CREATE} />
    </>
  );

  return (
    <Flex class_name="text-separator">
      <ContentTitle config={ITEM_HEADER} />
      <Flex.Item>
        <Flex.Content>
          
          <WTextField name="name" label="Nombre" value={item.name} onChange={on_string_change} />
          <WTextField name="code" label="Código" value={item.code} onChange={on_string_change} />
          <WTextField multiline rows={4} name="description" label="Descripción" value={item.description} onChange={on_string_change} />
          <V2MultiSelect selector="name" placeholder="Categoria" path="/v1/categories" params={{}} _ids={item.categories} on_select={on_categories_change}>
            <label>Categoria</label>
          </V2MultiSelect>
          <FormControlLabel
            control={<Checkbox name="is_clothes" checked={!!item.is_clothes} onChange={on_checkbox_change} />}
            label="Es ropa"
          />
          <FormControlLabel
            control={<Checkbox name="is_enabled" checked={!!item.is_enabled} onChange={on_checkbox_change} />}
            label="Habilitado"
          />
          <UImage image={item.image_id} height="150px" quality={1080} on_callback={on_image_change} />
          {/* <WTextField name="image_id" label="Image ID" value={item.image_id} onChange={on_string_change} /> */}
          {/* <UImages ids={item.image_ids} width="150px" height="150px" direction={UImages.H} on_callback={on_images_change} /> */}
        </Flex.Content>
        <Flex.Buttoms>
          {render_buttons()}
        </Flex.Buttoms>
      </Flex.Item>
      {/* <NewProductMockup /> */}
    </Flex>
  );
};

export { Edit };
