import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import Avatar from '@mui/material/Avatar';
import ButtonBase from '@mui/material/ButtonBase';
import Divider from '@mui/material/Divider';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import CheckIcon from '@mui/icons-material/Check';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import DesktopWindowsOutlinedIcon from '@mui/icons-material/DesktopWindowsOutlined';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';

import actions from 'store/actions/globals/v3';
import { set_theme_mode, ThemeMode } from 'store/slices/global/theme.slice';
import { GENERIC } from 'generics/constants/generic.constants';
import { OrganizationCreateModal } from 'administrator/features/header/modals/OrganizationCreateModal';
import default_image from '../../../assets/images/hardcode/male_user.jpeg';

import './AccountMenu.scss';

interface AccountMenuProps {
  show_console?: boolean;
}

type MenuView = 'main' | 'theme';

const THEME_OPTIONS: { mode: ThemeMode; label: string; Icon: typeof LightModeOutlinedIcon }[] = [
  { mode: 'light', label: 'Claro', Icon: LightModeOutlinedIcon },
  { mode: 'dark', label: 'Oscuro', Icon: DarkModeOutlinedIcon },
  { mode: 'system', label: 'Automático', Icon: DesktopWindowsOutlinedIcon },
];

const get_display_name = (account: any): string => {
  if (!account) {
    throw new Error('account is undefined');
  }
  return account.username || account.email;
};

const AccountMenu = ({ show_console = false }: AccountMenuProps) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { account } = useSelector((state: any) => state.auth);
  const theme_mode = useSelector((state: any): ThemeMode => state.theme.mode);
  const [anchor_el, set_anchor_el] = useState<HTMLElement | null>(null);
  const [view, set_view] = useState<MenuView>('main');
  const [organization_open, set_organization_open] = useState(false);

  if (!account) {
    return null;
  }

  const open = Boolean(anchor_el);
  const display_name = get_display_name(account);
  const image = account.image || default_image;
  const current_theme = THEME_OPTIONS.find((option) => option.mode === theme_mode);

  const on_open = (event: React.MouseEvent<HTMLElement>) => {
    if (!event) {
      throw new Error('event is undefined');
    }
    set_view('main');
    set_anchor_el(event.currentTarget);
  };

  const on_close = () => {
    set_anchor_el(null);
  };

  const on_navigate = (uri: string) => {
    if (!uri) {
      throw new Error('uri is undefined');
    }
    on_close();
    navigate(uri);
  };

  const on_theme_select = (mode: ThemeMode) => {
    if (!mode) {
      throw new Error('mode is undefined');
    }
    dispatch(set_theme_mode(mode));
  };

  const on_update_area = () => {
    on_navigate('/accounts/area');
  };

  const on_create_organization = () => {
    on_close();
    set_organization_open(true);
  };

  const on_logout = () => {
    on_close();
    navigate('/');
    dispatch(actions.auth.logout());
  };

  // MUI Menu needs direct MenuItem children (no fragments) for keyboard navigation
  const main_items = [
    <div key="profile" className="account-menu-profile">
      <Avatar className="account-menu-profile-avatar" src={image} alt={display_name} />
      <div className="account-menu-profile-text">
        <span className="account-menu-profile-name">{display_name}</span>
        {account.username && <span className="account-menu-profile-email">{account.email}</span>}
      </div>
    </div>,
    <MenuItem key="account" onClick={() => on_navigate('/accounts/detail')}>Mi cuenta</MenuItem>,
    <MenuItem key="area" onClick={on_update_area}>Actualizar Area</MenuItem>,
    show_console && (
      <MenuItem key="console" onClick={() => on_navigate(GENERIC.APP_BASE_URL)}>Consola</MenuItem>
    ),
    <Divider key="divider-1" />,
    <MenuItem key="theme" onClick={() => set_view('theme')}>
      <ListItemText>Tema</ListItemText>
      <span className="account-menu-hint">{current_theme?.label}</span>
      <ChevronRightIcon fontSize="small" />
    </MenuItem>,
    <Divider key="divider-2" />,
    <MenuItem key="organization" sx={{ color: 'primary.main' }} onClick={on_create_organization}>Crear organización</MenuItem>,
    <MenuItem key="logout" onClick={on_logout}>Cerrar sesión</MenuItem>,
  ];

  const theme_items = [
    <MenuItem key="back" onClick={() => set_view('main')}>
      <ListItemIcon><ChevronLeftIcon fontSize="small" /></ListItemIcon>
      <ListItemText>Volver</ListItemText>
    </MenuItem>,
    <Divider key="divider" />,
    ...THEME_OPTIONS.map(({ mode, label, Icon }) => (
      <MenuItem key={mode} selected={theme_mode === mode} onClick={() => on_theme_select(mode)}>
        <ListItemIcon><Icon fontSize="small" /></ListItemIcon>
        <ListItemText>{label}</ListItemText>
        {theme_mode === mode && <CheckIcon fontSize="small" />}
      </MenuItem>
    )),
  ];

  return (
    <>
      <ButtonBase
        className="account-menu-trigger"
        onClick={on_open}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <Avatar className="account-menu-trigger-avatar" src={image} alt={display_name} />
        <span className="account-menu-trigger-name">{display_name}</span>
        {open ? <KeyboardArrowUpIcon fontSize="small" /> : <KeyboardArrowDownIcon fontSize="small" />}
      </ButtonBase>

      <Menu
        anchorEl={anchor_el}
        open={open}
        onClose={on_close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { className: 'account-menu-paper' } }}
      >
        {view === 'main' ? main_items : theme_items}
      </Menu>

      {organization_open && <OrganizationCreateModal open={organization_open} set_open={set_organization_open} />}
    </>
  );
};

export { AccountMenu };
