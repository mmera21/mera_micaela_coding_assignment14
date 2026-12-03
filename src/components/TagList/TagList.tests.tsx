import { render, screen } from '@testing-library/react';
import TagList from './TagList';

describe('TagList', () => {
  test('shows one tag for each item', () => {
    render(<TagList items={['React', 'PHP', 'Docker']} label="Skills" />);
    expect(screen.getByRole('list', { name: 'Skills' })).toBeVisible();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  test('uses the background color it receives', () => {
    render(<TagList items={['React']} backgroundColor="#d9ead3" />);
    expect(screen.getByText('React')).toHaveStyleRule(
      'background-color',
      '#d9ead3',
    );
  });
});
