'use client'; // docs preview: server pages import every example

import * as React from 'react';
import { Badge, DescriptionList, DetailPanel } from '@nexub/react';

const orders = [
  { id: '1042', customer: 'Asha Rao', total: '$248.00', status: 'Paid' },
  { id: '1041', customer: 'Liam Tan', total: '$92.50', status: 'Refunded' },
  { id: '1040', customer: 'Mei Chen', total: '$1,310.00', status: 'Pending' },
] as const;
const tone = { Paid: 'success', Refunded: 'neutral', Pending: 'warning' } as const;

export default function Example() {
  const [selected, setSelected] = React.useState<string | null>(null);
  const order = orders.find((o) => o.id === selected);
  return (
    <DetailPanel
      open={order != null}
      onClose={() => setSelected(null)}
      panelKey={selected ?? undefined}
      title={order ? `Order #${order.id}` : null}
      panel={
        order && (
          <DescriptionList.Root>
            <DescriptionList.Item label="Customer">{order.customer}</DescriptionList.Item>
            <DescriptionList.Item label="Total">{order.total}</DescriptionList.Item>
            <DescriptionList.Item label="Status">
              <Badge variant="soft" tone={tone[order.status]}>{order.status}</Badge>
            </DescriptionList.Item>
          </DescriptionList.Root>
        )
      }
    >
      <ul className="flex flex-col gap-1">
        {orders.map((o) => (
          <li key={o.id}>
            <button
              type="button"
              aria-pressed={o.id === selected}
              onClick={() => setSelected(o.id)}
              className="nx-state-layer flex w-full items-center gap-3 rounded-shape-control bg-card px-4 py-3 text-start shadow-card aria-pressed:bg-selected"
            >
              <span className="flex-1 font-medium">#{o.id} · {o.customer}</span>
              <span className="tabular-nums">{o.total}</span>
            </button>
          </li>
        ))}
      </ul>
    </DetailPanel>
  );
}
