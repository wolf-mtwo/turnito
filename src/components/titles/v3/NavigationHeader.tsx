import React, { ReactNode } from 'react';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import './NavigationHeader.scss';

interface NavigationHeaderConfig {
  title?: string;
  subtitle?: string;
}

interface NavigationHeaderProps {
  config?: NavigationHeaderConfig;
  children?: ReactNode;
  previous_label?: string;
  next_label?: string;
  on_previous: (event: React.MouseEvent<HTMLButtonElement>) => void;
  on_next: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const NavigationHeader = ({
  config,
  children,
  previous_label = 'Anterior',
  next_label = 'Siguiente',
  on_previous,
  on_next,
}: NavigationHeaderProps) => (
  <div className="navigation-header">
    <div className="navigation-header-text">
      {config?.title && <h2 className="navigation-header-title">{config.title}</h2>}
      {config?.subtitle && <span className="navigation-header-subtitle">{config.subtitle}</span>}
    </div>
    <div className="navigation-header-actions">
      {children}
      <div className="navigation-header-arrows">
        <IconButton size="large" aria-label={previous_label} title={previous_label} onClick={on_previous}>
          <ChevronLeftIcon fontSize="large" />
        </IconButton>
        <IconButton size="large" aria-label={next_label} title={next_label} onClick={on_next}>
          <ChevronRightIcon fontSize="large" />
        </IconButton>
      </div>
    </div>
  </div>
);

export { NavigationHeader };
