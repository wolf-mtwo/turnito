import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { Flex } from 'components/grids/v5';

import Button from '@mui/material/Button';
import { HeaderButtons, HeaderTitle, HeaderFlex, HeaderContainer } from './container/HeaderContainer';
import { AreaSelector } from './AreaSelector';
import { HeaderOption } from './HeaderOption';
import { AccountMenu } from './AccountMenu';
import { MenuOption } from 'store/slices/global/menu.slice';
import { GENERIC } from 'generics/constants/generic.constants';

import './PublicHeader.scss';

const PublicHeader = () => {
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

  const on_console = () => {
    navigate(GENERIC.APP_BASE_URL);
  };

  return (
    <Flex.Scrap>
      <HeaderContainer>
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
          {account && (
            <AreaSelector />
          )}
          {!account && <Button variant="outlined" onClick={on_register}>Uneté</Button>}
          {!account && <Button variant="contained" onClick={on_login}>Iniciar session</Button>}
          {account && <Button variant="outlined" onClick={on_console}>Consola</Button>}
          {account && <AccountMenu />}
        </HeaderButtons>
      </HeaderContainer>
    </Flex.Scrap>
  );
};

export { PublicHeader };
