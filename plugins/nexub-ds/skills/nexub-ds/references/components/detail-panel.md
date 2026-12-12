# Detail Panel

A list with a side panel for the selected row: sticky, 24–26rem wide at 1024px and up; below that the app shows the detail as its own page.

- Package: `@nexub/react` · Category: Layout · Status: alpha
- Import: `import { DetailPanel } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/detail-panel

## When to use

- Orders, tickets, contacts: a list where people open one row at a time and keep the list in view.

## When not to use

- Edits that need the whole screen: open a page.
- Content that must stay on top of everything: use Drawer or Dialog.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  | Whether the panel is open (a row is selected). |
| `onClose` (required) | `() => void` |  | Called by the close button and Escape. Clear the selection here. |
| `title` (required) | `ReactNode` |  | The panel heading, e.g. the order number. Focus moves here on open. |
| `panel` (required) | `ReactNode` |  | The panel content (the selected row’s detail). |
| `children` (required) | `ReactNode` |  | The list. |
| `panelKey` | `React.Key` |  | What the panel shows (the selected row’s id). When it changes while open, focus moves to the heading again and returns to the new row on close. |
| `headingLevel` | `2 \| 3 \| 4` | `2` | Heading level of `title`. |
| `closeLabel` | `string` |  | Accessible name of the close button. Default: the localised "Close". |
| `onModeChange` | `(mode: 'split' \| 'page') => void` |  | Called when the layout switches at 1024px. |
| `panelClassName` | `string` |  | Extra classes for the panel. Set `--detail-panel-top` (default 1rem) on the layout or the panel to stop the sticky panel under a sticky app bar. |
| `useDetailPanelMode()` | `() => 'split' \| 'page'` |  | Hook: `split` at 1024px and up (list and panel), `page` below (show the detail as its own page). `page` on the server and first render. `DETAIL_PANEL_QUERY` is the media query. |

## Example: Orders

Select a row to open its detail. Below 1024px the panel does not render.

```tsx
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
```

More examples (Page below 1024px): https://nexub-ds-docs.pages.dev/components/detail-panel

## Accessibility

- Roles: complementary (`aside`), named by the heading
- `Escape`: Closes the panel and returns focus to the row.
- On open, focus moves to the heading; Tab reaches the close button next.
- On close (button or Escape), focus returns to the row that opened the panel.

Related: [data-table](data-table.md), [list-row](list-row.md), [drawer](drawer.md), [card](card.md)
