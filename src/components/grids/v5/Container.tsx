import React from 'react';

interface ContainerProps {
  width?: string;
  height?: string;
  position?: React.CSSProperties['position'];
  class_name?: string;
  children?: React.ReactNode;
}

const Container = ({ width = '100%', height = '100%', position, class_name, children }: ContainerProps) => {
  const style: React.CSSProperties = {
    width: width,
    maxWidth: '100%',
    height,
    margin: 'auto',
  };

  if (position) {
    style.position = position;
  }

  return (
    <div className={class_name} style={style}>
      {children}
    </div>
  );
};

export { Container };
