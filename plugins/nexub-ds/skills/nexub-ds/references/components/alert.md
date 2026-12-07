# Alert

Inline contextual message with optional title, icon, and dismiss action.

- Package: `@nexub/react` · Category: Feedback · Status: stable
- Import: `import { Alert } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/alert

## When to use

- Communicating system status, errors, or success after an action
- Showing inline validation feedback inside a form
- Warning the user about a potentially risky operation
- Providing contextual information relevant to the current page

## When not to use

- Transient messages — use Toast for ephemeral notifications
- Blocking the user for a required decision — use AlertDialog
- Marketing or promotional messaging
- Replacing empty states — use EmptyState instead

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'neutral'` | Semantic colour tone of the alert. |
| `title` | `ReactNode` |  | Bold title rendered at the top of the alert. 11.5: any content (a link, a name in bold); was a string. |
| `icon` | `ReactNode` |  | Custom icon rendered to the left of the content. |
| `action` | `ReactNode` |  | Action element (e.g. a button) rendered beside the content. |
| `onClose` | `() => void` |  | When provided, renders a close button that calls this handler. |

## Example: Default

```tsx
import { Alert } from '@nexub/react';

export default function Example() {
  return <Alert tone="info" title="Heads up">Your trial expires in 3 days.</Alert>;
}
```

More examples (Tones, Dismissible): https://nexub-ds-docs.pages.dev/components/alert
