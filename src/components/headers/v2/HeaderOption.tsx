import React from 'react';
import { useNavigate } from 'react-router';

import Button from '@mui/material/Button';
import { MenuOption } from 'store/slices/global/menu.slice';

interface HeaderOptionProps {
  option: MenuOption;
}

const HeaderOption = ({ option }: HeaderOptionProps) => {
  const navigate = useNavigate();

  const on_click = () => {
    if (!option) {
      throw new Error('option is undefined');
    }
    // external links open in a new tab, internal ones use the router
    if (/^https?:\/\//.test(option.uri)) {
      window.open(option.uri, '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(option.uri);
  };

  return (
    <Button variant={option.variant || 'text'} onClick={on_click}>
      {option.label}
    </Button>
  );
};

export { HeaderOption };
