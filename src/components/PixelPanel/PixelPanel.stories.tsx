import type { Meta, StoryObj } from '@storybook/react';
import PixelPanel from './PixelPanel';

const meta: Meta<typeof PixelPanel> = {
  title: 'Portfolio/PixelPanel',
  component: PixelPanel,
  argTypes: {
    title: { control: 'text' },
    backgroundColor: { control: 'color' },
  },
};
export default meta;

type Story = StoryObj<typeof PixelPanel>;

export const Default: Story = {
  args: {
    title: 'About me',
    backgroundColor: '#fff8ec',
    children: <p>A cozy box to group the content of each section.</p>,
  },
};

export const WithoutTitle: Story = {
  args: {
    backgroundColor: '#fde4ec',
    children: <p>A panel can also be used without a title.</p>,
  },
};
