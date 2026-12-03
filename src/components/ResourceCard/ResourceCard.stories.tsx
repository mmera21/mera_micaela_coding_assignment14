import type { Meta, StoryObj } from '@storybook/react';
import ResourceCard from './ResourceCard';

const meta: Meta<typeof ResourceCard> = {
  title: 'Portfolio/ResourceCard',
  component: ResourceCard,
  argTypes: {
    title: { control: 'text' },
    icon: { control: 'text' },
    summary: { control: 'text' },
    link: { control: 'text' },
    backgroundColor: { control: 'color' },
  },
};
export default meta;

type Story = StoryObj<typeof ResourceCard>;

export const Default: Story = {
  args: {
    title: 'MDN Web Docs',
    icon: '/images/icon-book.svg',
    summary: 'My go-to reference for HTML, CSS and JavaScript.',
    link: 'https://developer.mozilla.org/',
    backgroundColor: '#fff8ec',
  },
};

export const Pink: Story = {
  args: {
    title: 'Storybook Docs',
    icon: '/images/icon-palette.svg',
    summary: 'How to write stories and document a component library.',
    link: 'https://storybook.js.org/docs',
    backgroundColor: '#fde4ec',
  },
};
