import type { Meta, StoryObj } from '@storybook/react';
import ProjectCard from './ProjectCard';

const meta: Meta<typeof ProjectCard> = {
  title: 'Portfolio/ProjectCard',
  component: ProjectCard,
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    image: { control: 'text' },
    imageAlt: { control: 'text' },
    link: { control: 'text' },
    techList: { control: 'object' },
    backgroundColor: { control: 'color' },
  },
};
export default meta;

type Story = StoryObj<typeof ProjectCard>;

export const Default: Story = {
  args: {
    title: 'UI Component Library',
    description:
      'A reusable React and TypeScript component library documented in Storybook.',
    image: '/images/component-library.svg',
    imageAlt: 'Pixel drawing of a window with UI components',
    link: 'https://github.com/mmera21/mera_micaela_ui_assigment13',
    techList: ['React', 'TypeScript', 'Storybook'],
    backgroundColor: '#fff8ec',
  },
};

export const WithScreenshot: Story = {
  args: {
    title: 'The Heritage Kitchen',
    description: 'A digital family cookbook built with PHP and MySQL.',
    image: '/images/heritage-kitchen.jpg',
    imageAlt: 'Home page of The Heritage Kitchen',
    link: 'https://github.com/mmera21/heritage-kitchen',
    techList: ['PHP 8', 'MySQL', 'Bootstrap 5'],
    backgroundColor: '#fde4ec',
  },
};
