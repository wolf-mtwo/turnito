import React from 'react';
import { useSelector } from 'react-redux';
import { Chip } from '@mui/material';

import { toast } from 'generics/services/v4';
import { WButton } from 'components/forms/v3';
import { Area } from 'administrator/models/area.model';

import { BUSINESS_TEMPLATES, BusinessTemplate } from './business.templates';
import { TemplateResult, use_business_template } from './use_business_template';

import './BusinessTemplateCards.scss';

interface BusinessTemplateCardsProps {
  on_applied?: (template: BusinessTemplate) => void;
}

interface AppsState {
  apps: { area: Area | null };
}

const select_area = (state: AppsState) => state.apps.area;

const format_result = (result: TemplateResult) => {
  const parts = [
    result.specialties && `${result.specialties} especialidades`,
    result.services && `${result.services} servicios`,
    result.collaborators && `${result.collaborators} colaboradores`,
    result.clients && `${result.clients} clientes`,
  ].filter(Boolean);
  return parts.length ? `Se agregaron ${parts.join(', ')}` : 'Todo ya estaba registrado';
};

interface BusinessCardProps {
  template: BusinessTemplate;
  on_apply: (template: BusinessTemplate) => void;
}

const BusinessCard = ({ template, on_apply }: BusinessCardProps) => {
  const on_apply_click = () => {
    on_apply(template);
  };

  return (
    <div className="business-card">
      <h3>{template.title}</h3>
      <p className="description">{template.description}</p>
      <div className="specialties">
        {template.specialties.map((name) => <Chip key={name} size="small" label={name} />)}
      </div>
      <ul className="counts">
        <li>{`${template.services.length} servicios`}</li>
        <li>{`${template.collaborators.length} colaboradores`}</li>
        <li>{`${template.clients.length} clientes`}</li>
      </ul>
      <WButton variant="contained" on_click={on_apply_click} label="Cargar" />
    </div>
  );
};

const BusinessTemplateCards = ({ on_applied }: BusinessTemplateCardsProps) => {
  const area = useSelector(select_area);
  const { apply_template } = use_business_template();

  const on_apply = (template: BusinessTemplate) => {
    if (!area) {
      toast.danger('Selecciona un área primero');
      return;
    }
    const result = apply_template(template, area);
    toast.success(format_result(result));
    on_applied?.(template);
  };

  return (
    <div className="business-cards">
      {BUSINESS_TEMPLATES.map((template) => (
        <BusinessCard key={template.key} template={template} on_apply={on_apply} />
      ))}
    </div>
  );
};

export { BusinessTemplateCards };
