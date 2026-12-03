import React from 'react';
import styled from 'styled-components';
import Img from '../Img';
import TagList from '../TagList';
import { ProjectCardProps } from './ProjectCard.types';

const Wrapper = styled.article<{ $bg: string }>`
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 1.5rem;
  align-items: start;
  background-color: ${(p) => p.$bg};
  border: 4px solid #5c2a3e;
  box-shadow: 6px 6px 0 #5c2a3e;
  padding: 1.25rem;
  margin-bottom: 2rem;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const ImageFrame = styled.div`
  border: 3px solid #5c2a3e;
  background-color: #fde4ec;
  line-height: 0;

  img {
    border-radius: 0;
    max-width: 100%;
    image-rendering: pixelated;
  }
`;

const Title = styled.h3`
  margin: 0 0 0.75rem;
  font-size: 1rem;
  line-height: 1.5;
`;

const Description = styled.p`
  margin: 0 0 1rem;
  line-height: 1.6;
`;

const Link = styled.a`
  display: inline-block;
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background-color: #a8c69f;
  color: #5c2a3e;
  border: 3px solid #5c2a3e;
  box-shadow: 3px 3px 0 #5c2a3e;
  font-weight: bold;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 #5c2a3e;
  }
`;

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  image,
  imageAlt,
  link,
  techList,
  backgroundColor = '#fff8ec',
}) => (
  <Wrapper data-testid="project-card" $bg={backgroundColor}>
    <ImageFrame>
      <Img src={image} alt={imageAlt} />
    </ImageFrame>
    <div>
      <Title>{title}</Title>
      <Description>{description}</Description>
      <TagList items={techList} label={`${title} tech list`} />
      <Link href={link} target="_blank" rel="noreferrer">
        View project ▸
      </Link>
    </div>
  </Wrapper>
);

export default ProjectCard;
