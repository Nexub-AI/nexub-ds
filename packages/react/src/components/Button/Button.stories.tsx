import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Button, type ButtonStatus } from './Button.js';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: 'Button',
    variant: 'filled',
    size: 'md',
  },
};

const variants = ['filled', 'tonal', 'outlined', 'text', 'glass', 'destructive', 'accent', 'link'] as const;
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
const tones = ['neutral', 'info', 'success', 'warning', 'danger', 'leap', 'bookub', 'payub', 'founderub'] as const;

/** Every variant, enabled and disabled, plus the size ladder and tones. */
export const Gallery: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {variants.map((v) => (
        <div key={v} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <Button variant={v}>{v}</Button>
          <Button variant={v} disabled>
            Disabled
          </Button>
        </div>
      ))}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        {sizes.map((s) => (
          <Button key={s} size={s}>
            Size {s}
          </Button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {tones.map((t) => (
          <Button key={t} tone={t}>
            {t}
          </Button>
        ))}
      </div>
    </div>
  ),
};

/** Async feedback: idle → loading → success (or error on every other press). */
export const Async: Story = {
  render: () => {
    const AsyncDemo = () => {
      const [status, setStatus] = React.useState<ButtonStatus>('idle');
      const [fail, setFail] = React.useState(false);
      const run = () => {
        setStatus('loading');
        window.setTimeout(() => {
          setStatus(fail ? 'error' : 'success');
          setFail((f) => !f);
          window.setTimeout(() => setStatus('idle'), 1500);
        }, 1200);
      };
      return (
        <Button status={status} onClick={run} errorLabel="Could not save, try again">
          Save changes
        </Button>
      );
    };
    return <AsyncDemo />;
  },
};

/** 10.3: `variant="tonal"` with a tone is a soft, coloured button (the role's container pair). */
export const TonalTones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button variant="tonal">Default</Button>
      {(['neutral', 'info', 'success', 'warning', 'danger'] as const).map((t) => (
        <Button key={t} variant="tonal" tone={t}>
          {t}
        </Button>
      ))}
    </div>
  ),
};

/** 13.2 calm: pill buttons. `lg` (40px) for the primary action, `md` (36px) for the rest; tonal and text are quiet. */
export const CalmVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <Button size="lg">Create</Button>
        <Button>Save</Button>
        <Button variant="tonal">Export</Button>
        <Button variant="outlined">Share</Button>
        <Button variant="text">Cancel</Button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        {(['filled', 'tonal', 'text'] as const).map((v) => (
          <Button key={v} variant={v} leadingIcon={<span aria-hidden="true">+</span>}>
            New {v}
          </Button>
        ))}
      </div>
      <div data-density="compact" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        {sizes.map((s) => (
          <Button key={s} size={s} variant="tonal">
            Compact {s}
          </Button>
        ))}
      </div>
    </div>
  ),
};
