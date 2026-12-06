import { Screen } from 'components/screens/v2';
import { Flex } from 'components/grids/v5';
import { BACKGROUND } from 'generics/constants';
import { PublicHeader } from 'components/headers/v2';

import './About.scss';

const About = () => (
  <Screen background={BACKGROUND}>
    <PublicHeader />
    <Flex.Item>
      <div className="about-page">
        <div className="about-content">
          <p className="about-ask">
            preguntar por,
            {' '}
            <span className="about-name">REXXAR</span>
          </p>
          <div className="about-contact">
            <p>Email: rex.mtwo@outlook.com</p>
            <p>Telefono: 75319656</p>
          </div>
        </div>
      </div>
    </Flex.Item>
  </Screen>
);

export { About };
