import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DetailPanel } from './DetailPanel.js';
import { Badge } from '../Badge/Badge.js';

const meta: Meta<typeof DetailPanel> = {
  title: 'Components/DetailPanel',
  component: DetailPanel,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof DetailPanel>;

const orders = [
  { id: '1042', customer: 'Asha Rao', total: '$248.00', status: 'Paid', tone: 'success' },
  { id: '1041', customer: 'Liam Tan', total: '$92.50', status: 'Refunded', tone: 'neutral' },
  { id: '1040', customer: 'Mei Chen', total: '$1,310.00', status: 'Pending', tone: 'warning' },
] as const;

function Orders({ initial = null }: { initial?: string | null }) {
  const [selected, setSelected] = React.useState<string | null>(initial);
  const order = orders.find((o) => o.id === selected);
  return (
    <div className="min-h-[32rem] bg-ground p-6">
      <DetailPanel
        open={order != null}
        onClose={() => setSelected(null)}
        panelKey={selected ?? undefined}
        title={order ? `Order #${order.id}` : null}
        panel={
          order && (
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-body-md">
              <dt className="text-on-surface-variant">Customer</dt>
              <dd>{order.customer}</dd>
              <dt className="text-on-surface-variant">Total</dt>
              <dd className="tabular-nums">{order.total}</dd>
              <dt className="text-on-surface-variant">Status</dt>
              <dd>
                <Badge variant="soft" tone={order.tone}>{order.status}</Badge>
              </dd>
            </dl>
          )
        }
      >
        <ul className="flex flex-col gap-2">
          {orders.map((o) => (
            <li key={o.id}>
              <button
                type="button"
                aria-pressed={o.id === selected}
                onClick={() => setSelected(o.id)}
                className="nx-state-layer flex w-full items-center gap-3 rounded-shape-container border border-card-edge bg-card px-4 py-3 text-start shadow-card aria-pressed:bg-[var(--color-selected)]"
              >
                <span className="flex-1 font-medium">#{o.id} · {o.customer}</span>
                <span className="tabular-nums">{o.total}</span>
              </button>
            </li>
          ))}
        </ul>
      </DetailPanel>
    </div>
  );
}

/** Select a row. At 1024px and up the panel opens beside the list; below that only the list renders. */
export const Default: Story = { render: () => <Orders /> };

/** Open on a row (the visual baseline). */
export const Open: Story = { render: () => <Orders initial="1042" /> };
