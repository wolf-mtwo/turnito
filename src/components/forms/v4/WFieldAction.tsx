import React, { ReactNode } from 'react';

import './WFieldAction.scss';

interface WFieldActionProps {
  children: ReactNode;
  // shown next to the field, e.g. a button to create the missing option
  action?: ReactNode;
}

const WFieldAction = ({ children, action }: WFieldActionProps) => {
  if (!action) {
    return <>{children}</>;
  }
  return (
    <div className="w-field-action">
      <div className="field">{children}</div>
      <div className="action">{action}</div>
    </div>
  );
};

export { WFieldAction };
export type { WFieldActionProps };
