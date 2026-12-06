import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import Button from '@mui/material/Button';
import AssignmentIcon from '@mui/icons-material/Assignment';
import HandymanIcon from '@mui/icons-material/Handyman';
import EngineeringIcon from '@mui/icons-material/Engineering';
import BuildCircleIcon from '@mui/icons-material/BuildCircle';
import BalanceIcon from '@mui/icons-material/Balance';
import SummarizeIcon from '@mui/icons-material/Summarize';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { Screen } from 'components/screens/v2';
import { Flex } from 'components/grids/v5';
import { GENERIC, BACKGROUND } from 'generics/constants';
import { PublicHeader } from 'components/headers/v2';

import './Home.scss';

const MODULES = [
  {
    icon: <AssignmentIcon />,
    title: 'Proyectos',
    description: 'Organiza cada obra por módulos y da seguimiento a su avance de principio a fin.',
    uri: `${GENERIC.APP_BASE_URL}/projects`,
  },
  {
    icon: <HandymanIcon />,
    title: 'Materiales',
    description: 'Controla precios y cantidades de los materiales que utilizas en tus presupuestos.',
    uri: `${GENERIC.APP_BASE_URL}/materials`,
  },
  {
    icon: <EngineeringIcon />,
    title: 'Mano de obra',
    description: 'Define cuadrillas y costos de mano de obra para cada actividad del proyecto.',
    uri: `${GENERIC.APP_BASE_URL}/workers`,
  },
  {
    icon: <BuildCircleIcon />,
    title: 'Herramientas y equipo',
    description: 'Registra el equipo y las herramientas necesarias para cada construcción.',
    uri: `${GENERIC.APP_BASE_URL}/tools`,
  },
  {
    icon: <BalanceIcon />,
    title: 'Unidades y parámetros',
    description: 'Estandariza unidades de medida y parámetros para mantener presupuestos consistentes.',
    uri: `${GENERIC.APP_BASE_URL}/measures`,
  },
  {
    icon: <SummarizeIcon />,
    title: 'Reportes técnicos',
    description: 'Genera reportes de presupuesto, precios unitarios y especificaciones listos para entregar.',
    uri: `${GENERIC.APP_BASE_URL}/projects`,
  },
];

const FAQS = [
  {
    question: '¿Qué es Constructor?',
    answer: 'Es la herramienta de ingeniería que centraliza el presupuesto de tus obras: materiales, mano de obra, herramientas y reportes en un solo lugar.',
  },
  {
    question: '¿Cómo empiezo un proyecto?',
    answer: 'Crea tu cuenta, inicia sesión y desde el módulo Proyectos podrás dar de alta una obra y comenzar a presupuestarla por módulos.',
  },
  {
    question: '¿Puedo obtener reportes de mis presupuestos?',
    answer: 'Sí, cada proyecto permite generar reportes de presupuesto general, por categoría, precios unitarios y especificaciones técnicas.',
  },
];

const Home = () => {
  const navigate = useNavigate();
  const { account } = useSelector((state: any) => state.auth);

  const handle_select = () => {
    navigate(GENERIC.APP_BASE_URL);
  };

  const handle_login = () => {
    navigate('/login');
  };

  const handle_register = () => {
    navigate('/register');
  };

  const handle_module = (uri: any) => {
    if (!uri) {
      return;
    }
    navigate(account ? uri : '/login');
  };

  const scroll_to_modules = () => {
    const node = document.getElementById('modulos');
    if (node) {
      node.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Screen background={BACKGROUND}>
      <PublicHeader />
      <Flex.Item>
        <div className="home-page">
          <div className="home-content">
        <h1 className="home-title">{GENERIC.APP_FULL_NAME}</h1>
        <Button variant="contained" size="large" onClick={handle_select}>
          Mis proyectos
        </Button>
      </div>
        </div>
      </Flex.Item>
    </Screen>
  );
};

export { Home };
