import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { Modal } from '@mui/material';

import { toast } from 'generics/services/v4';
import service from 'app/api/sales/v2';
import { BUTTON_LABELS } from 'components/generics/v2';
import { ContentTitle } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { WButton, WNumberField, WTextField } from 'components/forms/v3';
import { useFormReducer } from 'generics/functions/forms/v2';
import { ProductStock } from 'app/models/product-stocks.model';
import { ProductIn, ProductInOperationType } from 'app/models/product-ins.model';

import { List } from '../stock-log-list/List';
import { DateRangeFilter, DateRange } from './DateRangeFilter';

const PAGE_SIZE = 30;

const OPERATION_TYPES: { key: ProductInOperationType; value: string }[] = [
  { key: 'in', value: 'Entrada' },
  { key: 'out', value: 'Salida' },
];

const IN_HEADER = { context: 'Inventario', title: 'Registrar compra' };
const OUT_HEADER = { context: 'Inventario', title: 'Registrar venta' };

const default_range = (): DateRange => ({
  start_date: moment().startOf('day').subtract(29, 'days').toDate(),
  end_date: moment().endOf('day').toDate(),
});

interface ProductStockUpdateProps {
  current: ProductStock;
}

const ProductStockUpdate = ({ current: product_stock }: ProductStockUpdateProps) => {
  const [loading, set_loading] = useState(false);
  const [page, set_page] = useState(1);
  const [has_more, set_has_more] = useState(false);
  const [logs, set_logs] = useState<ProductIn[]>([]);
  const [range, set_range] = useState<DateRange>(default_range);
  const [in_open, set_in_open] = useState(false);
  const [out_open, set_out_open] = useState(false);
  const {
    item: item_in,
    on_number_change: on_number_change_in,
    on_string_change: on_string_change_in,
  } = useFormReducer({
    description: 'Compra regular',
    amount: 10,
    price_buy: product_stock.price_buy,
    price_sale: product_stock.price_sale,
  });

  const {
    item: item_out,
    on_number_change: on_number_change_out,
    on_string_change: on_string_change_out,
  } = useFormReducer({
    description: 'Venta regular',
    amount: 10,
    price_buy: product_stock.price_buy,
    price_sale: product_stock.price_sale,
  });

  const load_logs = (page: number, date_range: DateRange) => {
    set_loading(true);

    service.product_ins.find_by(
      { page, limit: PAGE_SIZE },
      {
        stock_id: product_stock._id,
        start_date: date_range.start_date.toISOString(),
        end_date: date_range.end_date.toISOString(),
      },
    )
    .then(({ data }) => {
      set_logs((prev) => (page === 1 ? [...data] : [...prev, ...data]));
      set_has_more(data.length === PAGE_SIZE);
      set_loading(false);
    })
    .catch((error) => {
      set_loading(false);
      toast.api_danger(error);
    });
  };

  const on_submit_in = () => {
    service.product_stocks.increase(product_stock._id, {
      ...item_in,
      operation_type: 'in' as ProductInOperationType,
    })
    .then(() => {
      set_in_open(false);
      set_page(1);
      load_logs(1, range);
    })
    .catch(toast.api_danger);
  };

  const on_submit_out = () => {
    service.product_stocks.increase(product_stock._id, {
      ...item_out,
      operation_type: 'out' as ProductInOperationType,
    })
    .then(() => {
      set_out_open(false);
      set_page(1);
      load_logs(1, range);
    })
    .catch(toast.api_danger);
  };

  const on_search = () => {
    set_page(1);
    load_logs(1, range);
  };

  const on_previous_page = () => {
    const previous_page = page - 1;
    set_page(previous_page);
    load_logs(previous_page, range);
  };

  const on_next_page = () => {
    const next_page = page + 1;
    set_page(next_page);
    load_logs(next_page, range);
  };

  useEffect(() => {
    set_page(1);
    load_logs(1, range);
    // eslint-disable-next-line
  }, [product_stock._id, range]);

  return (
    <Flex class_name="text-separator">
      <Flex.Content>
        <Flex direction={Flex.H}>
          <WButton variant="contained" on_click={() => set_in_open(true)} label="Registrar compra" />
          <WButton variant="outlined" on_click={() => set_out_open(true)} label="Registrar venta" />
        </Flex>
      </Flex.Content>

      <Modal open={in_open} onClose={() => set_in_open(false)}>
        <Flex class_name="dialog-generic-flex text-separator">
          <ContentTitle config={IN_HEADER} />
          <Flex.Content>
            <WNumberField name="amount" label="Cantidad" value={item_in.amount} onChange={on_number_change_in} />
            <WNumberField name="price_buy" label="Precio compra" value={item_in.price_buy} onChange={on_number_change_in} />
            <WTextField name="description" label="Descripcion" value={item_in.description} onChange={on_string_change_in} />
          </Flex.Content>
          <Flex.Buttoms>
            <WButton variant="outlined" on_click={() => set_in_open(false)} label={BUTTON_LABELS.CANCEL} />
            <WButton variant="contained" on_click={on_submit_in} label="Registrar compra" />
          </Flex.Buttoms>
        </Flex>
      </Modal>

      <Modal open={out_open} onClose={() => set_out_open(false)}>
        <Flex class_name="dialog-generic-flex text-separator">
          <ContentTitle config={OUT_HEADER} />
          <Flex.Content>
            <WNumberField name="amount" label="Cantidad" value={item_out.amount} onChange={on_number_change_out} />
            <WNumberField name="price_sale" label="Precio venta" value={item_out.price_sale} onChange={on_number_change_out} />
            <WTextField name="description" label="Descripcion" value={item_out.description} onChange={on_string_change_out} />
          </Flex.Content>
          <Flex.Buttoms>
            <WButton variant="outlined" on_click={() => set_out_open(false)} label={BUTTON_LABELS.CANCEL} />
            <WButton variant="contained" on_click={on_submit_out} label="Registrar venta" />
          </Flex.Buttoms>
        </Flex>
      </Modal>

      <Flex.Item>
        <DateRangeFilter range={range} on_change={set_range} on_search={on_search} />
        <List items={logs} operation_types={OPERATION_TYPES} />
        <Flex.End>
          <WButton variant="outlined" on_click={on_previous_page} disabled={page === 1 || loading} label="Anterior" />
          <WButton variant="outlined" on_click={on_next_page} disabled={!has_more || loading} label="Siguiente" />
        </Flex.End>
      </Flex.Item>
    </Flex>
  );
};

export { ProductStockUpdate };
