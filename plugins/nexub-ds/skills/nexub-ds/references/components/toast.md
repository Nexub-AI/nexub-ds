# Toast

Imperative toast notifications using the toast object. Render <Toaster /> once in your layout.

- Package: `@nexub/react` · Category: Feedback · Status: stable
- Import: `import { Toast } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/toast

## When to use

- Confirming a non-blocking action (file saved, message sent)
- Reporting a background event the user should know about
- Providing brief feedback that disappears automatically
- Offering an undo action immediately after a destructive operation

## When not to use

- Critical errors that block the user — use Alert or AlertDialog
- Information the user must read and acknowledge — use Dialog
- Persistent status that should remain visible — use Alert
- Long messages with multiple lines of text

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Toaster expand` | `boolean` | `false` | Always show toasts as a list. By default they collapse into a stack that fans out on hover or focus, which also pauses their timers. |
| `Toaster position` | `'top-start' \| 'top-center' \| 'top-end' \| 'bottom-start' \| 'bottom-center' \| 'bottom-end'` | `'top-end'` | Where the stack sits (5.1). Start and end follow the reading direction; bottom positions stack upward. |
| `Toaster visibleToasts` | `number` | `3` | How many toasts show at once. Older ones are hidden visually but stay in the live region. |
| `toast.success(title, opts?)` (required) | `string` |  | Show a success toast with an optional options object. |
| `toast.error(title, opts?)` (required) | `string` |  | Show an error toast. |
| `toast.warning(title, opts?)` (required) | `string` |  | Show a warning toast. |
| `toast.info(title, opts?)` (required) | `string` |  | Show an info toast. |
| `toast.custom(title, opts?)` (required) | `string` |  | Show a default/custom toast. |
| `toast.undoable(title, opts)` (required) | `UndoableToastOptions` |  | A toast with an Undo action (beta, 1.7.0). Undo calls `opts.onUndo`; any other close (timer, swipe, close button, `toast.dismiss`) calls `opts.onCommit`, exactly once. Returns the toast id. |
| `undoable opts` | `{ onUndo; onCommit?; undoLabel?; description?; duration? }` |  | `undoLabel` defaults to the `undo` message ("Undo"). Commit the change in `onCommit`, not before showing the toast. |
| `opts.description` | `string` |  | Secondary supporting text below the title. |
| `opts.duration` | `number` | `5000` | Time in ms before auto-dismiss. Use Infinity to persist. |
| `opts.action` | `{ label: string; onClick: () => void }` |  | Renders an action button inside the toast. |

## Example: Default

```tsx
import { Button, toast } from '@nexub/react';

// The docs root layout already renders <Toaster />; a second one doubles every toast.
export default function Example() {
  return (
    <Button variant="outlined" onClick={() => toast.custom('Changes saved', { description: 'Your profile has been updated.' })}>
      Show toast
    </Button>
  );
}
```

More examples (Variants, With action, Undoable delete): https://nexub-ds-docs.pages.dev/components/toast
