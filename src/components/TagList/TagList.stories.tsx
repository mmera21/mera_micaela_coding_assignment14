import type { Meta, StoryObj } from '@storybook/react';
import TagList from './TagList';

const meta: Meta<typeof TagList> = {
  title: 'Portfolio/TagList',
  component: TagList,
  argTypes: {
    items: { control: 'object' },
    label: { control: 'text' },
    backgroundColor: { control: 'color' },
  },
};
export default meta;

type Story = StoryObj<typeof TagList>;

export const Default: Story = {
  args: {
    items: ['React', 'TypeScript', 'Storybook'],
    label: 'Tech list',
    backgroundColor: '#fde4ec',
  },
};

export const Green: Story = {
  args: {
    items: ['Docker', 'Git', 'VS Code'],
    label: 'Tools',
    backgroundColor: '#d9ead3',
  },
};
