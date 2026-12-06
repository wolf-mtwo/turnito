import './HeaderContainer.scss';

const HeaderContainer = ({ children }) => (
  <div className="header-container">
    {children}
  </div>
);

const HeaderTitle = ({ children }) => (
  <div className="header-title">
    {children}
  </div>
);

const HeaderButtons = ({ children }) => (
  <div className="header-buttons">
    {children}
  </div>
);

const HeaderFlex = ({ children }) => (
  <div className="header-flex">
    {children}
  </div>
);

export {
  HeaderContainer,
  HeaderButtons,
  HeaderFlex,
  HeaderTitle,
};
