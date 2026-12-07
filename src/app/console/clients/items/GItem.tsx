import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuid_v4 } from 'uuid';

import { BUTTON_LABELS, RemoveDialog } from 'components/generics/v2';
import { PageHeader } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { useFormReducer } from 'generics/functions/forms/v2';
import { WButton } from 'components/forms/v3';
import { WTextField } from 'components/forms/v4';
import { Area } from 'administrator/models/area.model';
import { Client } from 'app/models/clients.model';
import { create, edit, remove } from 'app/slices/sales/clients.slice';

import { ITEM_HEADER, ROUTE } from '../constants';

interface GItemProps {
  area: Area;
}

interface ClientsState {
  s_clients: Client[];
}

const GItem = ({ area }: GItemProps) => {
  const { _id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const is_new = _id === undefined;
  const client = useSelector((state: ClientsState) => (
    state.s_clients.find((item) => item._id === _id)
  ));
  const { item, set_item, on_string_change } = useFormReducer<Partial<Client>>({ area_id: area._id });

  useEffect(() => {
    if (client) set_item(client);
  }, [client, set_item]);

  const go_to_list = () => {
    navigate(ROUTE.LIST);
  };

  const build_client = (): Client => {
    const now = new Date().toISOString();
    return {
      _id: client?._id || uuid_v4(),
      area_id: client?.area_id || area._id,
      name: (item.name || '').trim(),
      phone: item.phone?.trim(),
      email: item.email?.trim(),
      created_at: client?.created_at || now,
      updated_at: now,
    };
  };

  const on_create_click = () => {
    dispatch(create(build_client()));
    go_to_list();
  };

  const on_update_click = () => {
    dispatch(edit(build_client()));
    go_to_list();
  };

  const on_remove = () => {
    if (_id) dispatch(remove({ _id }));
    go_to_list();
  };

  const render_buttons = () => {
    if (is_new) {
      return (
        <>
          <WButton variant="outlined" on_click={go_to_list} label={BUTTON_LABELS.CANCEL} />
          <WButton variant="contained" on_click={on_create_click} label={BUTTON_LABELS.CREATE} disabled={!item.name?.trim()} />
        </>
      );
    }

    return (
      <>
        <RemoveDialog label={BUTTON_LABELS.REMOVE} on_click={on_remove} />
        <WButton variant="contained" on_click={on_update_click} label={BUTTON_LABELS.UPDATE} disabled={!client || !item.name?.trim()} />
      </>
    );
  };

  return (
    <Flex class_name="text-separator">
      <PageHeader config={ITEM_HEADER} />
      <Flex.Item>
        <Flex.Content>
          <WTextField name="name" label="Nombre" value={item.name} on_change={on_string_change} />
          <WTextField name="phone" label="Teléfono" value={item.phone} on_change={on_string_change} />
          <WTextField name="email" label="Correo" value={item.email} on_change={on_string_change} />
        </Flex.Content>
        <Flex.Buttoms>
          {render_buttons()}
        </Flex.Buttoms>
      </Flex.Item>
    </Flex>
  );
};

export { GItem };
