import React from 'react';
import styled from 'styled-components';
import { PixelPanelProps } from './PixelPanel.types';

// A "dialog box" like the ones in cozy pixel games.
const Panel = styled.section<{ $bg: string }>`
  position: relative;
  background-color: ${(p) => p.$bg};
  color: #5c2a3e;
  border: 4px solid #5c2a3e;
  box-shadow: 6px 6px 0 #5c2a3e;
  padding: 2rem 1.5rem 1.5rem;
  margin: 2.5rem 0 1.5rem;

  @media (max-width: 600px) {
    padding: 1.75rem 1rem 1rem;
  }
`;

const Title = styled.h2`
  position: absolute;
  top: -1.1rem;
  left: 1rem;
  margin: 0;
  padding: 0.5rem 0.75rem;
  background-color: #f4a6c0;
  border: 4px solid #5c2a3e;
  font-size: 0.8rem;
`;

const PixelPanel: React.FC<PixelPanelProps> = ({
  title,
  children,
  backgroundColor = '#fff8ec',
}) => (
  <Panel data-testid="pixel-panel" $bg={backgroundColor}>
    {title && <Title>{title}</Title>}
    {children}
  </Panel>
);

export default PixelPanel;
