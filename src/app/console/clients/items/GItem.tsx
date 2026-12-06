import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

import { BUTTON_LABELS, RemoveDialog } from 'components/generics/v2';
import { toast } from 'generics/services/v4';
import { ContentTitle } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { useFormReducer } from 'generics/functions/forms/v2';
import { useCrudNavigation } from 'generics/functions/crud/v1';
import { WButton, WTextField } from 'components/forms/v3';
import { Area } from 'administrator/models/area.model';
import { Client } from 'app/models/clients.model';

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
  } = useFormReducer<Partial<Client>>({ area_id: area._id });
  const {
    on_save,
    on_update,
    on_remove,
    on_cancel,
  } = useCrudNavigation<Client>(service, ROUTE.LIST, _id);

  const on_create_click = () => {
    on_save(item);
  };

  const on_update_click = () => {
    on_update(item);
  };

  useEffect(() => {
    if (is_new) return;

    service.get_by_id(_id as string)
    .then(({ data }) => {
      set_item(data);
    })
    .catch(toast.api_danger);
  }, [is_new, _id, set_item]);

  const render_buttons = () => {
    if (is_new) {
      return (
        <>
          <WButton variant="outlined" on_click={on_cancel} label={BUTTON_LABELS.CANCEL} />
          <WButton variant="contained" on_click={on_create_click} label={BUTTON_LABELS.CREATE} />
        </>
      );
    }

    return (
      <>
        <RemoveDialog label={BUTTON_LABELS.REMOVE} on_click={on_remove} />
        <WButton variant="contained" on_click={on_update_click} label={BUTTON_LABELS.UPDATE} />
      </>
    );
  };

  return (
    <Flex class_name="text-separator">
      <ContentTitle config={ITEM_HEADER} />
      <Flex.Item>
        <Flex.Content>
          <WTextField name="name" label="Nombre" value={item.name} onChange={on_string_change} />
          <WTextField name="email" label="Correo" value={item.email} onChange={on_string_change} />
          <WTextField name="phone" label="Teléfono" value={item.phone} onChange={on_string_change} />
          <WTextField multiline rows={4} name="description" label="Descripción" value={item.description} onChange={on_string_change} />
        </Flex.Content>
        <Flex.Buttoms>
          {render_buttons()}
        </Flex.Buttoms>
      </Flex.Item>
    </Flex>
  );
};

export { GItem };
