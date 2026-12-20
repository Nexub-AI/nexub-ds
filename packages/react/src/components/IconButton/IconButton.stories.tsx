import type { Meta, StoryObj } from '@storybook/react';
import { IconButton } from './IconButton.js';

const meta: Meta<typeof IconButton> = {
  title: 'Components/IconButton',
  component: IconButton,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof IconButton>;

export const Default: Story = {
  args: {
    label: 'Action',
    variant: 'ghost',
    size: 'md',
    children: '★',
  },
};

export const Loading: Story = {
  args: { label: 'Saving', variant: 'solid', loading: true, children: '★' },
};

export const WithTooltip: Story = {
  args: { label: 'Favourite', variant: 'outline', tooltip: true, children: '★' },
};

/** 13.2 calm: round at every size (md 36px, sm 32px); ghost and subtle match Button's text and tonal. */
export const CalmShapes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(['ghost', 'subtle', 'outline', 'solid'] as const).map((variant) => (
        <div key={variant} className="flex items-center gap-3">
          {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
            <IconButton key={size} label={`${variant} ${size}`} variant={variant} size={size}>
              ★
            </IconButton>
          ))}
          <IconButton label={`${variant} disabled`} variant={variant} disabled>
            ★
          </IconButton>
        </div>
      ))}
    </div>
  ),
};
