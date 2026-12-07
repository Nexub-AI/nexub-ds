# Fade

Animates opacity between 0 and 1 based on the `in` prop.

- Package: `@nexub/react` · Category: Motion · Status: stable
- Import: `import { MotionFade } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/motion-fade

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `in` (required) | `boolean` |  | When true, fades content in. When false, fades it out. |
| `duration` | `'instant' \| 'fast' \| 'normal' \| 'slow' \| 'slower'` | `'normal'` | Controls the animation speed using the design token scale. |
| `unmountOnExit` | `boolean` | `false` | Removes the element from the DOM after the exit animation completes. |
| `as` | `React.ElementType` | `'div'` | The HTML element or component to render as the wrapper. |
| `children` (required) | `React.ReactNode` |  | Content to animate. |

## Example: Default

```tsx
import { Fade, Card, Text } from '@nexub/react';

export default function Example() {
  return <Fade in><Card className="w-50"><Text size="body-sm">Faded in content</Text></Card></Fade>;
}
```

More examples (Toggle, Slow spring): https://nexub-ds-docs.pages.dev/components/motion-fade
