import React, { ReactNode } from 'react';

import { WButton } from 'components/forms/v3';

import './ProductStockCurtain.scss';

interface ProductStockCurtainProps {
  active: boolean;
  label: string;
  on_enable: () => void;
  children?: ReactNode;
}

const ProductStockCurtain = ({ active, label, on_enable, children = null }: ProductStockCurtainProps) => (
  <div className="product-stock-curtain-wrapper">
    {children}
    {active && (
      <div className="product-stock-curtain">
        <WButton variant="contained" on_click={on_enable} label={label} />
      </div>
    )}
  </div>
);

export { ProductStockCurtain };
