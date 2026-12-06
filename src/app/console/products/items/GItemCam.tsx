import React, { useCallback, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import Webcam from 'react-webcam';
import { Checkbox, FormControlLabel } from '@mui/material';

import { files, toast } from 'generics/services/v4';
import { MultiSelect as V2MultiSelect } from 'components/forms/v2';
import { BUTTON_LABELS, RemoveDialog } from 'components/generics/v2';
import { ContentTitle } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { useFormReducer } from 'generics/functions/forms/v2';
import { useCrudNavigation } from 'generics/functions/crud/v1';
import { WButton, WTextField } from 'components/forms/v3';
import stock_service from 'app/api/sales/v2';
import loader from 'generics/services/v4/loader.service';
import { Area } from 'administrator/models/area.model';
import { Product } from 'app/models/products.model';

import { DEFAULT_PRODUCT_STOCK } from '../product.constants';
import { service, ITEM_HEADER, ROUTE } from '../constants';

const videoConstraints = {
  width: 512,
  height: 512,
  facingMode: 'environment',
};

navigator.permissions.query({ name: 'camera' })
.then((permissionObj) => {
  console.info(permissionObj.state);
})
.catch((error) => {
  console.error('Got error :', error);
});

interface GItemCamProps {
  area: Area;
}

const GItemCam = ({ area }: GItemCamProps) => {
  const { _id } = useParams();
  const navigate = useNavigate();
  const [is_new] = useState(_id === undefined);
  const {
    item,
    set_item,
    on_string_change,
    on_checkbox_change,
  } = useFormReducer<Partial<Product>>({
    group_id: area.group_id,
    name: '',
    description: '',
    categories: [],
    is_clothes: false,
  });
  const {
    on_update,
    on_remove,
    on_cancel,
  } = useCrudNavigation<Product>(service, ROUTE.LIST, _id);
  const webcamRef = React.useRef(null);

  const on_save = useCallback(() => {
    if (item.name === '') {
      toast.danger('Ingresar un nombre');
      return;
    }

    const image_src = webcamRef.current.getScreenshot();

    loader.resolve()
    .then(loader.start)
    .then(() => files.upload_string_images(image_src, (chuck) => {
      /* eslint-disable no-console */
      console.log('uploading..', Math.round((100 * chuck.loaded) / chuck.total));
    }))
    .then(({ data }) => service.create({ ...item, image_id: data._id }))
    .then(({ data }) => stock_service.product_stocks.create({
      product_id: data._id,
      area_id: area._id,
      ...DEFAULT_PRODUCT_STOCK,
    }))
    .then(() => {
      navigate(ROUTE.LIST);
    })
    .then(loader.stop)
    .catch(toast.api_danger);
  }, [webcamRef, item, navigate, area]);

  const on_categories_change = (_ids: string[]) => {
    set_item({ ...item, categories: _ids });
  };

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
          <WButton variant="contained" on_click={on_save} label={BUTTON_LABELS.CREATE} />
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
          <WTextField fullWidth name="name" label="Nombre" value={item.name} onChange={on_string_change} />
          <V2MultiSelect selector="name" placeholder="Categoria" path="/v1/categories" params={{}} _ids={item.categories} on_select={on_categories_change}>
            <label>Categoria</label>
          </V2MultiSelect>
          <FormControlLabel
            control={<Checkbox name="is_clothes" checked={!!item.is_clothes} onChange={on_checkbox_change} />}
            label="Es ropa"
          />
          <Webcam
            audio={false}
            height="auto"
            width="100%"
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={videoConstraints}
          />
        </Flex.Content>
        <Flex.Buttoms>
          {render_buttons()}
        </Flex.Buttoms>
      </Flex.Item>
    </Flex>
  );
};

export { GItemCam };
