import { render, screen } from '@testing-library/react';
import ResourceCard from './ResourceCard';

describe('ResourceCard', () => {
  test('shows the title and summary as a link', () => {
    render(
      <ResourceCard
        title="MDN Web Docs"
        icon="/images/icon-book.svg"
        summary="Docs for the web"
        link="https://developer.mozilla.org/"
      />,
    );
    const card = screen.getByRole('link', { name: /mdn web docs/i });
    expect(card).toBeVisible();
    expect(card).toHaveAttribute('href', 'https://developer.mozilla.org/');
    expect(screen.getByText('Docs for the web')).toBeVisible();
  });

  test('uses the background color it receives', () => {
    render(
      <ResourceCard
        title="Docs"
        icon="/images/icon-book.svg"
        summary="Summary"
        link="https://example.com"
        backgroundColor="#fde4ec"
      />,
    );
    expect(screen.getByTestId('resource-card')).toHaveStyleRule(
      'background-color',
      '#fde4ec',
    );
  });
});
