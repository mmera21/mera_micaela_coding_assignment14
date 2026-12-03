import { render, screen } from '@testing-library/react';
import ProjectCard from './ProjectCard';

const props = {
  title: 'My project',
  description: 'A short description',
  image: '/images/project.png',
  imageAlt: 'Project screenshot',
  link: 'https://github.com/mmera21/project',
  techList: ['React', 'TypeScript'],
};

describe('ProjectCard', () => {
  test('shows the title, description, image and tech list', () => {
    render(<ProjectCard {...props} />);
    expect(screen.getByTestId('project-card')).toBeVisible();
    expect(screen.getByRole('heading', { name: 'My project' })).toBeVisible();
    expect(screen.getByText('A short description')).toBeVisible();
    expect(screen.getByAltText('Project screenshot')).toBeVisible();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  test('links to the project in a new tab', () => {
    render(<ProjectCard {...props} />);
    const link = screen.getByRole('link', { name: /view project/i });
    expect(link).toHaveAttribute('href', props.link);
    expect(link).toHaveAttribute('target', '_blank');
  });
});
