import React from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

import { MultiSelect as V2MultiSelect } from 'components/forms/v2';
import { Flex } from 'components/grids/v5';
import { UImage, UImages } from 'components/images/v3';
import { WTextField } from 'components/forms/v3';
import { Product } from 'app/models/products.model';

interface ProductDetailProps {
  item: Partial<Product>;
  on_string_change: (event: any) => void;
  on_checkbox_change: (event: any) => void;
  on_image_change: (data: any) => void;
  on_images_change: (ids: string[]) => void;
  on_categories_change: (_ids: string[]) => void;
}

const ProductDetail = ({
  item,
  on_string_change,
  on_checkbox_change,
  on_image_change,
  on_images_change,
  on_categories_change,
}: ProductDetailProps) => (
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
    <WTextField name="image_id" label="Image ID" value={item.image_id} onChange={on_string_change} />
    <UImages ids={item.image_ids} width="150px" height="150px" direction={UImages.H} on_callback={on_images_change} />
  </Flex.Content>
);

export { ProductDetail };
