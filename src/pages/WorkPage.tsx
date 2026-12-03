import React from 'react';
import PixelPanel from '../components/PixelPanel';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/portfolio';

const WorkPage: React.FC = () => (
  <PixelPanel title="Work">
    <p>Some of the projects I have built during my program.</p>
    {projects.map((project) => (
      <ProjectCard key={project.title} {...project} />
    ))}
  </PixelPanel>
);

export default WorkPage;
