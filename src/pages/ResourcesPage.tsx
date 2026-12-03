import React from 'react';
import styled from 'styled-components';
import PixelPanel from '../components/PixelPanel';
import ResourceCard from '../components/ResourceCard';
import { resources } from '../data/portfolio';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
`;

const ResourcesPage: React.FC = () => (
  <PixelPanel title="Resources">
    <p>The sites that helped me learn the most.</p>
    <Grid>
      {resources.map((resource) => (
        <ResourceCard key={resource.title} {...resource} />
      ))}
    </Grid>
  </PixelPanel>
);

export default ResourcesPage;
