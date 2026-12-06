import React, { useCallback, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';

import { BUTTON_LABELS, RemoveDialog } from 'components/generics/v2';
import { toast } from 'generics/services/v4';
import { ContentTitle } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { useFormReducer } from 'generics/functions/forms/v2';
import { WButton, WTextField } from 'components/forms/v3';

import { service, ITEM_HEADER, ROUTE } from '../constants';

const GItem = ({ area }) => {
  const { _id } = useParams();
  const navigate = useNavigate();
  const [is_new] = useState(_id === undefined);
  const {
    item,
    set_item,
    on_string_change,
  } = useFormReducer({ area_id: area._id });

  const on_create = () => {
    service.create(item)
    .then(() => {
      navigate(ROUTE.LIST);
    })
    .catch(toast.api_danger);
  };

  const on_update = () => {
    service.update(_id, item)
    .then(() => {
      navigate(ROUTE.LIST);
    })
    .catch(toast.api_danger);
  };

  const on_cancel = () => {
    navigate(ROUTE.LIST);
  };

  const on_delete = useCallback(() => {
    service.remove(_id)
    .then(() => {
      navigate(ROUTE.LIST);
    })
    .catch(toast.api_danger);
  }, [navigate, _id]);

  useEffect(() => {
    if (is_new) return;

    service.get_by_id(_id)
    .then(({ data }) => {
      set_item(data);
    })
    .catch(toast.api_danger);
  }, [is_new, _id, set_item]);

  const render_buttons = () => {
    if (is_new) {
      return (
        <>
          <WButton variant="outlined" on_click={on_cancel} label="Cancelar" />
          <WButton variant="contained" on_click={on_create} label={BUTTON_LABELS.CREATE} />
        </>
      );
    }

    return (
      <>
        <RemoveDialog label={BUTTON_LABELS.REMOVE} on_click={on_delete} />
        <WButton variant="contained" on_click={on_update} label={BUTTON_LABELS.UPDATE} />
      </>
    );
  };

  return (
    <Flex class_name="text-separator">
      <ContentTitle config={ITEM_HEADER} />
      <Flex.Item>
        <Flex.Content>
          <WTextField fullWidth name="name" label="Medida" value={item.name} onChange={on_string_change} />
          <WTextField fullWidth name="abbreviation" label="Abreviatura" value={item.abbreviation} onChange={on_string_change} />
          <WTextField fullWidth multiline rows={4} name="description" label="Descripción" value={item.description} onChange={on_string_change} />
        </Flex.Content>
        <Flex.Buttoms>
          {render_buttons()}
        </Flex.Buttoms>
      </Flex.Item>
    </Flex>
  );
};

export { GItem };
