import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button, Modal } from '@mui/material';

import { toast } from 'generics/services/v4';
import { ContentTitle } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { useFormReducer } from 'generics/functions/forms/v2';
import { WButton, WTextField, WNumberField } from 'components/forms/v3';
import { UImage } from 'components/images/v3';
import { generate_code } from 'generics/functions/basics';
import v2_services from 'app/api/sales/v2';
import { Area } from 'administrator/models/area.model';

import { service, ROUTE } from '../constants';

interface EasyCreateProps {
  area: Area;
}

interface EasyCreateForm {
  name: string;
  image_id: string | null;
  price_sale: number;
  amount: number;
}

const HEADER = {
  context: 'Productos',
  title: 'Creación rápida',
};

const INITIAL_ITEM: EasyCreateForm = {
  name: '',
  image_id: null,
  price_sale: 0,
  amount: 0,
};

const EasyCreate = ({ area }: EasyCreateProps) => {
  const navigate = useNavigate();
  const [open, set_open] = useState(false);
  const {
    item, set_item, on_string_change, on_image_change, on_float_change, on_number_change,
  } = useFormReducer<EasyCreateForm>(INITIAL_ITEM);

  const on_open = () => set_open(true);
  const on_close = () => set_open(false);

  const on_save = () => {
    service.create({
      group_id: area.group_id,
      name: item.name,
      description: '',
      image_id: item.image_id,
      image_ids: item.image_id ? [item.image_id] : [],
      categories: [],
      is_clothes: false,
      is_enabled: true,
      code: generate_code(),
    })
    .then(({ data: product }) => (
      v2_services.product_stocks.create({
        area_id: area._id,
        product_id: product._id,
        price_buy: 0,
        price_sale: item.price_sale,
        amount: item.amount,
        min: 0,
        max: item.amount,
        is_enabled: true,
      })
      .then(() => product)
    ))
    .then((product) => {
      toast.success('Producto creado correctamente');
      set_item(INITIAL_ITEM);
      set_open(false);
      navigate(`${ROUTE.LIST}/${product._id}`);
    })
    .catch(toast.api_danger);
  };

  return (
    <>
      <WButton variant="outlined" on_click={on_open} label="Crear facil" />
      <Modal open={open} onClose={on_close}>
        <Flex class_name="dialog-generic-flex text-separator">
          <ContentTitle config={HEADER} />
          <Flex.Content>
            <WTextField name="name" label="Nombre" value={item.name} onChange={on_string_change} />
            <UImage image={item.image_id ?? undefined} height="150px" on_callback={on_image_change} />
            <WNumberField name="price_sale" label="Precio de venta" value={item.price_sale} onChange={on_float_change} />
            <WNumberField name="amount" label="Cantidad" value={item.amount} onChange={on_number_change} />
          </Flex.Content>
          <Flex.Buttoms>
            <Button variant="outlined" onClick={on_close}>Cancelar</Button>
            <Button variant="contained" onClick={on_save} disabled={!item.name}>Crear</Button>
          </Flex.Buttoms>
        </Flex>
      </Modal>
    </>
  );
};

export { EasyCreate };
