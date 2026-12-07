# Illustration

A spot illustration for an empty, error, offline, success or full-page state, drawn in code so it follows the theme, dark mode and the product accent.

- Package: `@nexub/react` · Category: Data Display · Status: alpha
- Import: `import { Illustration } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/illustration

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind` (required) | `'noData' \| 'noResults' \| 'noAccess' \| 'serverError' \| 'offline' \| 'notFound' \| 'maintenance' \| 'success'` |  | Which drawing to show. Empty: noData or noResults; error: serverError, noAccess or notFound; offline; success (12.3). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 80, 120 or 160 CSS px wide. |
| `title` | `string` |  | Names the drawing for assistive technology. Without it the drawing is decorative. |

## Example: Default

```tsx
import { Illustration } from '@nexub/react';

export default function Example() {
  return <Illustration kind="noData" />;
}
```

More examples (Kinds, In a state): https://nexub-ds-docs.pages.dev/components/illustration

## Accessibility

- Roles: img (only with a `title`)
- Decorative by default: the svg has `aria-hidden`, so the state is read from its title and description alone.
- With `title` it is one image named by the title (`role="img"`, `aria-label`).
- Colours are roles only, so light, dark and product themes recolour it. Under forced colours every shape takes a system colour (Canvas / CanvasText), so the outline stays legible.
- Each drawing is a handful of shapes, well under 1 kB gzipped; no asset is fetched.

Related: [empty-state](empty-state.md), [error-state](error-state.md)
