# Count Badge

An unread count: a 20px primary pill that caps at 99+ and reads the real number.

- Package: `@nexub/react` · Category: Labels & Badges · Status: alpha
- Import: `import { CountBadge } from '@nexub/react';`
- Web only: Not ported yet (a 13.0 parity gap). On phones, use Badge with the count.
- Docs: https://nexub-ds-docs.pages.dev/components/count-badge

## When to use

- Unread counts on list rows, tabs and navigation items.

## When not to use

- Status or category labels: use Badge or Chip.
- Counts that are content, such as a total: show the number as text.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` (required) | `number` |  | The count. Nothing renders at 0 unless `showZero`. |
| `max` | `number` | `99` | Above this the badge shows "99+". |
| `showZero` | `boolean` | `false` | Render at 0 too. |
| `label` | `string` |  | Read instead of the number, e.g. "3 unread messages". Default: the localised "3 unread" (`messages.unreadNotifications`). |

## Example: Default

```tsx
import { CountBadge } from '@nexub/react';

export default function Example() {
  return <CountBadge count={3} />;
}
```

More examples (Counts): https://nexub-ds-docs.pages.dev/components/count-badge

## Accessibility

- Roles: none: the number is hidden and a visually hidden label is read
- Reads "140 unread" even when the badge shows 99+.

Related: [list-row](list-row.md), [badge](badge.md), [navigation-rail](navigation-rail.md)
