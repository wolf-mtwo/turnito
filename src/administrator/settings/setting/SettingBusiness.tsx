import React from 'react';

import { ContentTitle } from 'components/titles/v3';
import { BusinessTemplateCards } from 'app/console/business/BusinessTemplateCards';

import { BUSINESS_TITLE } from '../setting.constants';

import './SettingBusiness.scss';

const SettingBusiness = () => (
  <div className="setting-business">
    <ContentTitle config={BUSINESS_TITLE} />
    <p className="setting-business-text">
      Carga los datos de ejemplo de un tipo de negocio. Solo se agrega lo que aún no existe con el mismo nombre.
    </p>
    <BusinessTemplateCards />
  </div>
);

export { SettingBusiness };
