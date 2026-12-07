import React, { ChangeEvent, useId } from 'react';

import './WTextField.scss';

type WTextFieldEvent = ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;

interface WTextFieldProps {
  name?: string;
  label?: string;
  value?: string;
  placeholder?: string;
  type?: string;
  multiline?: boolean;
  rows?: number;
  disabled?: boolean;
  on_change: (event: WTextFieldEvent) => void;
}

const WTextField = (parameters: WTextFieldProps) => {
  if (!parameters) {
    throw new Error('parameters is undefined');
  }

  const {
    name,
    label,
    value = '',
    placeholder,
    type = 'text',
    multiline = false,
    rows = 4,
    disabled = false,
    on_change,
  } = parameters;
  const input_id = useId();

  return (
    <div className="w-text-field">
      {label && <label htmlFor={input_id}>{label}</label>}
      {multiline ? (
        <textarea
          id={input_id}
          name={name}
          value={value}
          rows={rows}
          placeholder={placeholder}
          disabled={disabled}
          onChange={on_change}
        />
      ) : (
        <input
          id={input_id}
          type={type}
          name={name}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          onChange={on_change}
        />
      )}
    </div>
  );
};

export { WTextField };
export type { WTextFieldProps, WTextFieldEvent };
