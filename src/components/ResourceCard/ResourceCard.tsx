import React from 'react';
import styled from 'styled-components';
import { ResourceCardProps } from './ResourceCard.types';

const Card = styled.a<{ $bg: string }>`
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  background-color: ${(p) => p.$bg};
  color: #5c2a3e;
  border: 4px solid #5c2a3e;
  box-shadow: 5px 5px 0 #5c2a3e;
  padding: 1rem;
  text-decoration: none;
  height: 100%;
  box-sizing: border-box;

  &:hover,
  &:focus-visible {
    transform: translate(3px, 3px);
    box-shadow: 2px 2px 0 #5c2a3e;
  }
`;

const Icon = styled.img`
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border: 3px solid #5c2a3e;
  image-rendering: pixelated;
`;

const Title = styled.h3`
  margin: 0 0 0.5rem;
  font-size: 0.85rem;
  line-height: 1.5;
`;

const Summary = styled.p`
  margin: 0;
  line-height: 1.5;
`;

const ResourceCard: React.FC<ResourceCardProps> = ({
  title,
  icon,
  summary,
  link,
  backgroundColor = '#fff8ec',
}) => (
  <Card
    data-testid="resource-card"
    href={link}
    target="_blank"
    rel="noreferrer"
    $bg={backgroundColor}
  >
    <Icon src={icon} alt="" />
    <div>
      <Title>{title}</Title>
      <Summary>{summary}</Summary>
    </div>
  </Card>
);

export default ResourceCard;
