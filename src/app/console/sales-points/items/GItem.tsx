import React, { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router';

import { toast } from 'generics/services/v4';
import { BUTTON_LABELS, RemoveDialog } from 'components/generics/v2';
import { ContentTitle } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { useFormReducer } from 'generics/functions/forms/v2';
import { useCrudNavigation } from 'generics/functions/crud/v1';
import { UImage } from 'components/images/v3';
import { WAccountSearch, WButton, WTextField } from 'components/forms/v3';
import { Area } from 'administrator/models/area.model';
import { Account } from 'administrator/accounts/models/account.model';
import { SalesPoint } from 'app/models/sales-points.model';

import { service, ITEM_HEADER, ROUTE } from '../constants';

interface GItemProps {
  area: Area;
}

const GItem = ({ area }: GItemProps) => {
  const { _id } = useParams();
  const [is_new] = useState(_id === undefined);
  const {
    item,
    set_item,
    on_string_change,
    on_image_change,
  } = useFormReducer<Partial<SalesPoint>>({ area_id: area._id, accounts: [] });
  const {
    on_save,
    on_update,
    on_remove,
    on_cancel,
  } = useCrudNavigation<SalesPoint>(service, ROUTE.LIST, _id);

  useEffect(() => {
    if (is_new) return;

    service.get_by_id(_id)
    .then(({ data }) => {
      set_item(data);
    })
    .catch(toast.api_danger);
  }, [is_new, _id, set_item]);

  const on_remove_account = useCallback((account_id: string) => {
    const accounts = (item.accounts || []).filter((account) => account !== account_id);

    service.update(item._id, {
      accounts,
    })
    .then(({ data }) => {
      set_item({
        ...item,
        accounts: [...data.accounts],
      });
    })
    .catch(toast.api_danger);
  }, [item, set_item]);

  const saveShopUsers = (selected: Account) => {
    const accounts = item.accounts || [];
    service.update(item._id, {
      accounts: [selected._id, ...accounts],
    })
    .then(({ data }) => {
      set_item({
        ...item,
        accounts: [...data.accounts],
      });
    })
    .catch(toast.api_danger);
  };

  const render_buttons = () => {
    if (is_new) {
      return (
        <>
          <WButton variant="outlined" on_click={on_cancel} label="Cancelar" />
          <WButton variant="contained" on_click={() => on_save(item)} label={BUTTON_LABELS.CREATE} />
        </>
      );
    }

    return (
      <>
        <RemoveDialog on_click={on_remove} />
        <WButton variant="contained" on_click={() => on_update(item)} label={BUTTON_LABELS.UPDATE} />
      </>
    );
  };

  return (
    <Flex class_name="text-separator">
      <ContentTitle config={ITEM_HEADER} />
      <Flex.Item>
        <Flex.Content>
          <WTextField name="name" label="Nombre del punto de venta" value={item.name} onChange={on_string_change} />
          <WTextField multiline rows={4} name="description" label="Descripción" value={item.description} onChange={on_string_change} />
          <UImage image={item.image_id} height="150px" on_callback={on_image_change} />
          {
            !is_new && (
              <WAccountSearch accounts={item.accounts || []} on_select={saveShopUsers} on_remove={on_remove_account} />
            )
          }
        </Flex.Content>
        <Flex.Buttoms>
          {render_buttons()}
        </Flex.Buttoms>
      </Flex.Item>
    </Flex>
  );
};

export { GItem };
