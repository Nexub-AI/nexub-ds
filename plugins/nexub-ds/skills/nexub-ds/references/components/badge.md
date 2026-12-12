# Badge

Small status indicator or label. Communicates state, category, or count.

- Package: `@nexub/react` · Category: Labels & Badges · Status: stable
- Import: `import { Badge } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/badge

## When to use

- Labelling a status, category, or tag on an item
- Showing a count or numeric indicator alongside an element
- Highlighting new, featured, or updated content
- Communicating a stage in a workflow (draft, published, archived)

## When not to use

- Interactive filtering — use FilterChip or Chip instead
- Long text labels that exceed 2–3 words
- Critical alerts requiring user action — use Alert or Toast
- Replacing a button — badges are non-interactive by design

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'solid' \| 'soft' \| 'outline'` | `'solid'` | Visual fill style. 13.1: `soft` is text on a status tint (`--color-{neutral,info,success,warning,error}-tint` with `--color-on-…-tint`); use it for status pills. |
| `tone` | `'success' \| 'danger' \| 'warning' \| 'info' \| 'neutral'` | `'neutral'` | Semantic color tone. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Badge size. |
| `leadingIcon` | `React.ReactNode` |  | Icon or dot rendered before the label. |
| `AgentBadge icon` | `ReactNode` |  | AgentBadge (12.2, beta): the leading icon. Default: a sparkle. AgentBadge is always `variant="soft"` and takes Badge's `tone`, `category` and `size`. |

## Example: Tones

```tsx
import { Badge } from '@nexub/react';

export default function Example() {
  return (
    <div className="flex gap-2 flex-wrap items-center justify-center">
      <Badge tone="success">Active</Badge>
      <Badge tone="danger">Error</Badge>
      <Badge tone="warning">Warning</Badge>
      <Badge tone="info">Info</Badge>
      <Badge tone="neutral">Draft</Badge>
    </div>
  );
}
```

More examples (Variants, With leading dot, Agent badge): https://nexub-ds-docs.pages.dev/components/badge

## Accessibility

- Roles: status (when conveying live state)
- `—`: Badges are non-interactive and have no keyboard handlers.
- Skipped in tab order. Decorative — never trap focus on a Badge.
- Reads as inline text. For live status changes, wrap in an element with `role="status"` and `aria-live="polite"`.
- For interactive equivalents (filtering, dismissing) reach for `Chip` or `FilterChip`.

Related: [chip](chip.md)
