import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import Webcam from 'react-webcam';
import { Button, Modal } from '@mui/material';

import { files, toast } from 'generics/services/v4';
import { ContentTitle } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { useFormReducer } from 'generics/functions/forms/v2';
import { WButton, WTextField, WNumberField } from 'components/forms/v3';
import { generate_code } from 'generics/functions/basics';
import v2_services from 'app/api/sales/v2';
import loader from 'generics/services/v4/loader.service';
import { Area } from 'administrator/models/area.model';

import { service, ROUTE } from '../constants';

interface CameraCreateProps {
  area: Area;
}

interface CameraCreateForm {
  name: string;
  price_sale: number;
  amount: number;
}

const HEADER = {
  context: 'Productos',
  title: 'Nuevo con camara',
};

const INITIAL_ITEM: CameraCreateForm = {
  name: '',
  price_sale: 0,
  amount: 0,
};

const VIDEO_CONSTRAINTS = {
  width: 512,
  height: 512,
  facingMode: 'environment',
};

const CameraCreate = ({ area }: CameraCreateProps) => {
  const navigate = useNavigate();
  const webcam_ref = useRef<Webcam>(null);
  const [open, set_open] = useState(false);
  const [image_src, set_image_src] = useState<string | null>(null);
  const {
    item, set_item, on_string_change, on_float_change, on_number_change,
  } = useFormReducer<CameraCreateForm>(INITIAL_ITEM);

  const on_open = () => set_open(true);
  const on_close = () => {
    set_open(false);
    set_image_src(null);
  };

  const on_capture = () => {
    const screenshot = webcam_ref.current?.getScreenshot();
    if (!screenshot) {
      toast.danger('No se pudo capturar la imagen');
      return;
    }
    set_image_src(screenshot);
  };

  const on_retake = () => set_image_src(null);

  const on_save = () => {
    loader.resolve()
    .then(loader.start)
    .then(() => (image_src ? files.upload_string_images(image_src, () => {}) : null))
    .then((response) => {
      const image_id = response?.data?._id ?? null;
      return service.create({
        group_id: area.group_id,
        name: item.name,
        description: '',
        image_id,
        image_ids: image_id ? [image_id] : [],
        categories: [],
        is_clothes: false,
        is_enabled: true,
        code: generate_code(),
      });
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
      on_close();
      navigate(`${ROUTE.LIST}/${product._id}`);
    })
    .then(loader.stop)
    .catch(loader.error)
    .catch(toast.api_danger);
  };

  return (
    <>
      <WButton variant="outlined" on_click={on_open} label="Nuevo con camara" />
      <Modal open={open} onClose={on_close}>
        <Flex class_name="dialog-generic-flex text-separator">
          <ContentTitle config={HEADER} />
          <Flex.Content>
            <WTextField name="name" label="Nombre" value={item.name} onChange={on_string_change} />
            {image_src ? (
              <img src={image_src} alt="captura" style={{ width: '100%', height: 'auto' }} />
            ) : (
              <Webcam
                audio={false}
                height="auto"
                width="100%"
                ref={webcam_ref}
                screenshotFormat="image/jpeg"
                videoConstraints={VIDEO_CONSTRAINTS}
              />
            )}
            {image_src
              ? <Button variant="outlined" onClick={on_retake}>Repetir foto</Button>
              : <Button variant="outlined" onClick={on_capture}>Capturar</Button>}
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

export { CameraCreate };
