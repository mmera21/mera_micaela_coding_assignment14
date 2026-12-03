import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );

describe('Portfolio app', () => {
  test('shows the basic information on the home page', () => {
    renderAt('/');
    expect(
      screen.getByRole('heading', { name: 'Basic information' }),
    ).toBeVisible();
    expect(screen.getByText('r.micaela.mera@gmail.com')).toBeVisible();
  });

  test('navigates to every section from the nav bar', () => {
    renderAt('/');
    fireEvent.click(screen.getByRole('link', { name: 'Work' }));
    expect(screen.getByText('The Heritage Kitchen')).toBeVisible();

    fireEvent.click(screen.getByRole('link', { name: 'Skills' }));
    expect(screen.getByRole('heading', { name: 'Tools' })).toBeVisible();

    fireEvent.click(screen.getByRole('link', { name: 'Resources' }));
    expect(screen.getByText('MDN Web Docs')).toBeVisible();

    fireEvent.click(screen.getByRole('link', { name: 'Setup' }));
    expect(
      screen.getByRole('heading', { name: 'Preferred editor font' }),
    ).toBeVisible();
  });

  test('sends unknown pages back to home', () => {
    renderAt('/does-not-exist');
    expect(
      screen.getByRole('heading', { name: 'Basic information' }),
    ).toBeVisible();
  });
});
