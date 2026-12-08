# Button

Triggers an action or event. Supports multiple variants, sizes, and semantic tones.

- Package: `@nexub/react` · Category: Actions · Status: stable
- Import: `import { Button } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/button

## When to use

- Triggering a primary or secondary action (submit, save, confirm)
- Navigating users to another page or step in a flow
- Opening a dialog, drawer, or modal overlay
- Destructive actions that need a visible, labelled control

## When not to use

- Inline text navigation — use a Link instead
- Icon-only controls — use IconButton for touch target compliance
- Selecting among multiple options — use ToggleGroup or SegmentedControl
- Passive information display with no action

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'filled' \| 'tonal' \| 'outlined' \| 'text' \| 'glass' \| 'hero' \| 'subtle' \| 'link' \| 'destructive' \| 'accent'` | `'primary'` | Visual style of the button. `hero` is the marketing-mode main button (gradient, glow, spring lift): a filled button outside `data-mode="marketing"`; one per screen. Deprecated in 8.4, removed in 9.0: the legacy aliases primary (filled), secondary (tonal), outline (outlined) and ghost (text) still work; `npx nexub-migrate --rules button-aliases --write` renames them. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Control height and padding. |
| `status` | `'idle' \| 'loading' \| 'success' \| 'error'` | `'idle'` | Async feedback (beta, 1.7.0). `loading` shows a spinner and blocks clicks but keeps focus; `success` draws a check; `error` shakes once. The label stays in flow, so the width holds. |
| `loading` | `boolean` | `false` | Alias for `status="loading"`. |
| `loadingLabel` | `string` | `'Loading'` | Announced when `status` becomes `loading`. |
| `successLabel` | `string` | `'Done'` | Announced on `success`. When set, it also replaces the visible label (with a check) instead of showing the check alone. |
| `errorLabel` | `string` | `'Something went wrong'` | Announced on `error`. |
| `disabled` | `boolean` | `false` | Disables the button. |
| `magnetic` | `boolean` | `false` | 4.3: drifts a few pixels toward the pointer on hover. For one key action per screen. Off for touch and reduced motion. |
| `fullWidth` | `boolean` | `false` | Stretches the button to fill its container. |
| `leadingIcon` | `React.ReactNode` |  | Icon rendered before the label. |
| `trailingIcon` | `React.ReactNode` |  | Icon rendered after the label. |
| `tone` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` |  | Semantic colour tone — overrides the variant colour with a semantic palette. |
| `asChild` | `boolean` | `false` | Merges props onto the immediate child element (Radix Slot). `status` and `loading` have no effect with `asChild`. |

## Example: Default

```tsx
import { Button } from '@nexub/react';

export default function Example() {
  return <Button variant="filled">Click me</Button>;
}
```

More examples (Variants, Sizes, States, Async, Hero (marketing mode), Magnetic): https://nexub-ds-docs.pages.dev/components/button

## Accessibility

- Roles: button
- `Space`: Activates the focused button.
- `Enter`: Activates the focused button.
- `Tab`: Moves focus to the button in document order.
- Receives focus in document order; `disabled` removes it from the tab sequence.
- Visible focus ring uses `--color-border-focus` and meets WCAG 2.4.7 contrast.
- Announces the visible label plus the implicit "button" role.
- While loading the button sets `aria-busy` and `aria-disabled` (not `disabled`), so focus stays on it and clicks are ignored.
- A button with `status` or `loading` renders a polite `role="status"` region next to it that announces `loadingLabel`, `successLabel` or `errorLabel` as the status changes.
- Pair icon-only triggers with `IconButton` for a 44×44 touch target.

Related: [icon-button](icon-button.md), [button-group](button-group.md), [link](link.md)
