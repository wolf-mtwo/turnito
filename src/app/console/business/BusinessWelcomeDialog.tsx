import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Modal } from '@mui/material';

import { storage } from 'generics/services/v4';
import { Flex } from 'components/grids/v5';
import { ContentTitle } from 'components/titles/v3';
import { WButton } from 'components/forms/v3';
import { Area } from 'administrator/models/area.model';

import { BusinessTemplateCards } from './BusinessTemplateCards';
import { use_business_template } from './use_business_template';

import './BusinessWelcomeDialog.scss';

interface AppsState {
  apps: { area: Area | null };
}

const DIALOG_HEADER = {
  context: 'Bienvenido',
  title: 'elige tu negocio',
};

const select_area = (state: AppsState) => state.apps.area;

// remembered per area, so the dialog shows only once
const welcome_key = (area_id: string) => `business_welcome_${area_id}`;

// on start, an area without specialties or services offers the business templates
const BusinessWelcomeDialog = () => {
  const area = useSelector(select_area);
  const { area_is_empty } = use_business_template();
  const [closed, set_closed] = useState(false);

  if (!area || closed || storage.load(welcome_key(area._id)) || !area_is_empty(area._id)) {
    return null;
  }

  const close = () => {
    storage.save(welcome_key(area._id), true);
    set_closed(true);
  };

  return (
    <Modal open={true} onClose={close}>
      <Flex class_name="dialog-generic-flex text-separator business-welcome-dialog">
        <ContentTitle config={DIALOG_HEADER} />
        <Flex.Scrap class_name="form-scrap">
          <p className="welcome-text">
            Carga especialidades, servicios, colaboradores y clientes de ejemplo. Luego puedes editarlos o cargar otro desde Ajustes · Negocio.
          </p>
          <BusinessTemplateCards on_applied={close} />
        </Flex.Scrap>
        <Flex.Buttoms>
          <WButton variant="outlined" on_click={close} label="Empezar vacío" />
        </Flex.Buttoms>
      </Flex>
    </Modal>
  );
};

export { BusinessWelcomeDialog };
