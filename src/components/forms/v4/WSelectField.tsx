import React, { ChangeEvent, useId } from 'react';

import './WSelectField.scss';

type WSelectFieldEvent = ChangeEvent<HTMLSelectElement>;

interface WSelectFieldOption {
  value: string;
  label: string;
}

interface WSelectFieldProps {
  name?: string;
  label?: string;
  value?: string;
  placeholder?: string;
  options: WSelectFieldOption[];
  disabled?: boolean;
  on_change: (event: WSelectFieldEvent) => void;
}

const WSelectField = (parameters: WSelectFieldProps) => {
  if (!parameters) {
    throw new Error('parameters is undefined');
  }

  const {
    name,
    label,
    value = '',
    placeholder = 'Seleccionar',
    options,
    disabled = false,
    on_change,
  } = parameters;
  const input_id = useId();

  const render_option = (option: WSelectFieldOption) => (
    <option key={option.value} value={option.value}>
      {option.label}
    </option>
  );

  return (
    <div className="w-select-field">
      {label && <label htmlFor={input_id}>{label}</label>}
      <select id={input_id} name={name} value={value} disabled={disabled} onChange={on_change}>
        <option value="" disabled={true}>{placeholder}</option>
        {options.map(render_option)}
      </select>
    </div>
  );
};

export { WSelectField };
export type { WSelectFieldProps, WSelectFieldEvent, WSelectFieldOption };
