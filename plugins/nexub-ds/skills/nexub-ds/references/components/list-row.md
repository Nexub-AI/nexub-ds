# List Row

A conversation or inbox row: avatar, title, time, a secondary line and an unread badge, with no dividers.

- Package: `@nexub/react` · Category: Data Display · Status: alpha
- Import: `import { ListRow } from '@nexub/react';`
- Web only: Not ported yet (a 13.0 parity gap). On phones, build the row from Avatar, Text and CountBadge in a pressable.
- Docs: https://nexub-ds-docs.pages.dev/components/list-row

## When to use

- Chat lists, inboxes and people pickers: one row per conversation or person, the current one selected.
- Rows that need an unread state: the time and preview turn stronger and a count or a dot appears.

## When not to use

- Tabular data with columns: use Table or DataTable.
- Settings and menus: use the menu components or a plain list of links.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `leading` | `ReactNode` |  | Leading slot, usually an `Avatar` (with `person` for a stable hue). |
| `title` (required) | `ReactNode` |  | The first line, truncated. |
| `meta` | `ReactNode` |  | Trailing text on the first line, usually the time. |
| `secondary` | `ReactNode` |  | The second line, e.g. the last message, truncated to one line. |
| `unread` | `boolean \| number` |  | A number shows a `CountBadge` (99+ cap), `true` an 8px primary dot read as "Unread". The time turns on-primary-container and the second line on-surface. |
| `badge` | `ReactNode` |  | A trailing badge on the second line; replaces the unread badge. |
| `selected` | `boolean` | `false` | `--color-selected` behind the row, with `aria-current` (`"page"` for links) or `aria-selected` (options). |
| `href` | `string` |  | Renders a link. Unsafe URLs (javascript: …) are dropped. `role="option"` instead renders an option for a listbox you manage (`aria-selected`); with neither, the row is a button. |
| `disabled` | `boolean` | `false` | A disabled button (or `aria-disabled` link and option). |

## Example: Chat list

Hover is surface-container-high, the selected row `--color-selected`; unread rows show a count or a dot.

```tsx
import * as React from 'react';
import { Avatar, ListRow } from '@nexub/react';

const chats = [
  { id: 'ada@nexub.com', name: 'Ada Lovelace', time: '09:41', text: 'The dashboard looks great.', unread: 3 },
  { id: 'grace@nexub.com', name: 'Grace Hopper', time: '09:12', text: 'Can you review the PR?', unread: true },
  { id: 'alan@nexub.com', name: 'Alan Turing', time: 'Mon', text: 'Thanks, that worked.', unread: false },
];

export default function Example() {
  const [selected, setSelected] = React.useState('alan@nexub.com');
  return (
    <ul aria-label="Chats" className="flex w-full max-w-sm flex-col gap-0.5">
      {chats.map((c) => (
        <li key={c.id}>
          <ListRow
            leading={<Avatar name={c.name} person={c.id} />}
            title={c.name}
            meta={c.time}
            secondary={c.text}
            unread={c.unread}
            selected={selected === c.id}
            onClick={() => setSelected(c.id)}
          />
        </li>
      ))}
    </ul>
  );
}
```

More examples (Links): https://nexub-ds-docs.pages.dev/components/list-row

## Accessibility

- Roles: button (default), link (`href`) or option (`role="option"`)
- `Tab`: Moves to the row (buttons and links). Options are moved by the listbox you build around them.
- `Enter / Space`: Activates the row.
- The row reads its title, time, second line and the unread state ("3 unread" or "Unread") as one name.
- Selected rows are `aria-current` (buttons and links) or `aria-selected` (options).
- Focus is the system focus ring, which follows the 16px corners.

Related: [avatar](avatar.md), [count-badge](count-badge.md), [notification-item](notification-item.md), [message-bubble](message-bubble.md)
