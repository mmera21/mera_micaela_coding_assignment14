import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NavBar from './NavBar';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Skills', to: '/skills' },
];

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <NavBar brand="Mika" links={links} />
    </MemoryRouter>,
  );

describe('NavBar', () => {
  test('shows the brand and every link', () => {
    renderAt('/');
    expect(screen.getByTestId('nav-bar')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Mika' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute(
      'href',
      '/work',
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  test('marks the link of the current page as active', () => {
    renderAt('/work');
    expect(screen.getByRole('link', { name: 'Work' })).toHaveClass('active');
    expect(screen.getByRole('link', { name: 'Skills' })).not.toHaveClass(
      'active',
    );
  });
});
