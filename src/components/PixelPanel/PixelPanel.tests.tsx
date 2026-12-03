import { render, screen } from '@testing-library/react';
import PixelPanel from './PixelPanel';

describe('PixelPanel', () => {
  test('shows the title and the content', () => {
    render(
      <PixelPanel title="About me">
        <p>Hello</p>
      </PixelPanel>,
    );
    expect(screen.getByTestId('pixel-panel')).toBeVisible();
    expect(screen.getByRole('heading', { name: 'About me' })).toBeVisible();
    expect(screen.getByText('Hello')).toBeVisible();
  });

  test('uses the background color it receives', () => {
    render(<PixelPanel backgroundColor="#fde4ec">Content</PixelPanel>);
    expect(screen.getByTestId('pixel-panel')).toHaveStyleRule(
      'background-color',
      '#fde4ec',
    );
  });
});
