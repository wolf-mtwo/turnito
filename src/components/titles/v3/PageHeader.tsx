import React, { ReactNode } from 'react';
import IconButton from '@mui/material/IconButton';
import MoreVertIcon from '@mui/icons-material/MoreVert';

import './PageHeader.scss';

interface PageHeaderConfig {
  title?: string;
}

interface PageHeaderProps {
  config?: PageHeaderConfig;
  children?: ReactNode;
  on_more?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const PageHeader = ({ config, children, on_more }: PageHeaderProps) => (
  <div className="page-header">
    <div className="page-header-text">
      {config?.title && <h2 className="page-header-title">{config.title}</h2>}
    </div>
    <div className="page-header-actions">
      {children}
      {on_more && (
        <IconButton aria-label="Más opciones" onClick={on_more}>
          <MoreVertIcon />
        </IconButton>
      )}
    </div>
  </div>
);

export { PageHeader };
