import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import NavBar from './NavBar';

const meta: Meta<typeof NavBar> = {
  title: 'Portfolio/NavBar',
  component: NavBar,
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/work']}>
        <Story />
      </MemoryRouter>
    ),
  ],
  argTypes: {
    brand: { control: 'text' },
    links: { control: 'object' },
    backgroundColor: { control: 'color' },
  },
};
export default meta;

type Story = StoryObj<typeof NavBar>;

export const Default: Story = {
  args: {
    brand: '★ Mika',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Work', to: '/work' },
      { label: 'Skills', to: '/skills' },
      { label: 'Resources', to: '/resources' },
      { label: 'Setup', to: '/setup' },
    ],
    backgroundColor: '#f4a6c0',
  },
};

export const Green: Story = {
  args: {
    ...Default.args,
    backgroundColor: '#a8c69f',
  },
};
