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
    navigate(option.uri);
  };

  return (
    <Button variant={option.variant || 'text'} onClick={on_click}>
      {option.label}
    </Button>
  );
};

export { HeaderOption };
