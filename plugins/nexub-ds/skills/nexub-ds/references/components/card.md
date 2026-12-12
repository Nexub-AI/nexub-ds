# Card

Surface container for grouping related content. Supports flat, surface, and interactive variants.

- Package: `@nexub/react` · Category: Layout · Status: stable
- Import: `import { Card } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/card

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'flat' \| 'surface' \| 'interactive' \| 'showcase'` | `'flat'` | 13.1: `flat` (the default) is an in-flow card: `--color-card` on the `--color-ground` page, with `--color-card-edge` and the `--elevation-card` lift (Tailwind: `bg-card border-card-edge shadow-card`). `interactive` lifts 2px on hover (spatial spring, elevation 1 → 2), sinks to 0.99 on press and adds a state layer. Use it for cards that are links or buttons. `showcase` is the marketing-mode card (24px corners, soft shadow, hover lift); a flat card outside `data-mode="marketing"`. |
| `accent` | `ProductKey \| DivisionKey` |  | With `variant="showcase"`: an app- or division-coloured top edge and tint in marketing mode. An app key sets `data-product`, a division key `data-division`. Keys beyond leap, bookub, payub and founderub need `@nexub/themes/products` or `@nexub/themes/divisions`. Only for product-specific content. |
| `effect` | `'none' \| 'sheen' \| 'tilt'` | `'none'` | Opt-in. `sheen` is a soft light that follows the pointer, with a brighter rim near the edge. `tilt` (4.3) also leans the card toward the pointer in 3D. Off for touch, reduced motion and reduced transparency. |
| `tone` | `ToneValue` | `undefined` | Applies a semantic left-border accent. |
| `asChild` | `boolean` | `false` | Merges props onto the immediate child element. |
| `surface` | `'solid' \| 'glass'` | `'solid'` | Liquid-glass material treatment — see Foundations → Materials. |
| `CardLink` | `AnchorHTMLAttributes & { asChild?: boolean }` |  | Put it around the card title to make the whole card one link. Its ::after covers the card and the card shows the focus ring. Give other controls inside the card `relative z-[1]`. Use `asChild` for a router link. |

## Example: Default

```tsx
import { Card, Text } from '@nexub/react';

export default function Example() {
  return (
    <div className="w-70">
      <Card>
        <div className="font-semibold mb-1 text-on-surface">Card title</div>
        <Text size="body-sm" tone="muted">Cards group related content on a raised surface.</Text>
      </Card>
    </div>
  );
}
```

More examples (Variants, Card link, Sheen, Showcase (marketing mode), Tilt): https://nexub-ds-docs.pages.dev/components/card

## Accessibility

- Roles: region (when used as a landmark)
- `Tab`: Focuses interactive children. The card itself is never focusable; with a CardLink, the link is.
- With a CardLink inside, the focus ring is drawn on the card, not around the title.
- Prefer CardLink over wrapping the whole card in `<a>`: the link’s accessible name stays the title instead of every word on the card.
- Group related content with a heading inside the Card so AT users can navigate by heading level.

Related: [media-card](media-card.md), [radio-card](radio-card.md), [alert](alert.md)
