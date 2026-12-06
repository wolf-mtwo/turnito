import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Button } from '@mui/material';

import { toast } from 'generics/services/v4';
import { ConfirmationDialog } from 'components/generics/v2';
import { ContentTitle } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { useCrudNavigation } from 'generics/functions/crud/v1';
import { ProductStock, ProductStockWithProduct } from 'app/models/product-stocks.model';

import { ProductStockUpdate } from './tabs/ProductStockUpdate';
import { service, ITEM_HEADER, ROUTE } from '../constants';

const GItem = () => {
  const { _id } = useParams();
  const [current, set_current] = useState<ProductStockWithProduct | null>(null);
  const [remove_open, set_remove_open] = useState(false);
  const { on_remove } = useCrudNavigation<ProductStock>(service, ROUTE.LIST, _id);

  useEffect(() => {
    service.get_by_id(_id as string)
    .then(({ data }) => {
      set_current(data);
    })
    .catch(toast.api_danger);
  }, [_id]);

  return (
    <Flex class_name="text-separator">
      <Button
        variant="contained"
        color="error"
        fullWidth
        onClick={() => set_remove_open(true)}
      >
        Eliminar Registro
      </Button>
      <ConfirmationDialog
        open={remove_open}
        title="Eliminar Registro"
        message="¿Estas seguro que quieres eliminar este registro?"
        on_confirm={on_remove}
        on_cancel={() => set_remove_open(false)}
      />
      <ContentTitle config={ITEM_HEADER} />
      <Flex.Item>
        {current && <ProductStockUpdate current={current.product_stock} />}
      </Flex.Item>
    </Flex>
  );
};

export { GItem };
