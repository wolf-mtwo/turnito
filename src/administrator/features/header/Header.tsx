import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import Button from '@mui/material/Button';
import { HeaderButtons, HeaderTitle, HeaderFlex, HeaderContainer } from 'components/headers/v2/container/HeaderContainer';
import { HeaderOption } from 'components/headers/v2/HeaderOption';
import { AccountMenu } from 'components/headers/v2/AccountMenu';
import { MenuOption } from 'store/slices/global/menu.slice';
import { GENERIC } from 'generics/constants/generic.constants';
import { AreaSelector } from './AreaSelector';
import { HeaderDrawerToggle } from './HeaderDrawerToggle';

import './Header.scss';

const Header = () => {
  const navigate = useNavigate();
  const { account } = useSelector((state: any) => state.auth);
  const { subtitle_options, helper_options } = useSelector((state: any) => state.menu);

  const on_home = () => {
    navigate('/');
  };

  const on_register = () => {
    navigate('/register');
  };

  const on_login = () => {
    navigate('/login');
  };

  return (
    <HeaderContainer>
      <HeaderDrawerToggle />
      <HeaderTitle>
        <div onClick={on_home}>
          {GENERIC.APP_FULL_NAME}
        </div>
      </HeaderTitle>
      <HeaderButtons>
        {subtitle_options.map((option: MenuOption) => (
          <HeaderOption key={option.key} option={option} />
        ))}
      </HeaderButtons>
      <HeaderFlex />
      <HeaderButtons>
        {helper_options.map((option: MenuOption) => (
          <HeaderOption key={option.key} option={option} />
        ))}
        {account && <AreaSelector />}
        {!account && <Button variant="outlined" onClick={on_register}>Uneté</Button>}
        {!account && <Button variant="contained" onClick={on_login}>Iniciar session</Button>}
        {account && !GENERIC.IS_SERVERLESS && <AccountMenu />}
      </HeaderButtons>
    </HeaderContainer>
  );
};

export { Header };
