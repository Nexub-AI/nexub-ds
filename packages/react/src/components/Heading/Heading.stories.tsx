import type { Meta, StoryObj } from '@storybook/react';
import { Heading } from './Heading.js';

const meta: Meta<typeof Heading> = {
  title: 'Components/Heading',
  component: Heading,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Heading>;

export const Default: Story = {
  args: {
    level: 2,
    children: 'Section heading',
  },
};

export const Display: Story = {
  args: {
    size: 'display',
    children: 'Display heading',
  },
};

/** 13.2: the page title, 24/32 at weight 650, -0.015em (the PageHeader title). */
export const Page: Story = {
  args: {
    level: 1,
    size: 'page',
    children: 'Orders',
  },
};

/** 13.2: a section or card title, 15/22 at weight 650, -0.005em. */
export const Section: Story = {
  args: {
    level: 3,
    size: 'section',
    children: 'Recent activity',
  },
};
