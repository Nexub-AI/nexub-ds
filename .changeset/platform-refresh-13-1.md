---
'@nexub/tokens': minor
'@nexub/react': minor
'@nexub/patterns': minor
---

**13.1 platform refresh.** What the platform apps need for their UI refresh, so no app paints these itself. No breaking API changes.

**Tokens (`@nexub/tokens`)**

- Page and card roles, both themes: `--color-ground` (the page behind content; = `surface`), `--color-card` (in-flow cards; white in light, a graphite step up in dark; = `surface-container-low`), `--color-pane` (a raised side pane, a half step under the cards in dark), `--color-card-edge` (transparent in light, white 7% in dark) and `--elevation-card` (light: `0 1px 2px` at 5%; dark: a 1px top highlight, white 6%).
- Tailwind: `bg-ground`, `bg-card`, `bg-pane`, `border-card-edge` (and `border-edge`), `shadow-card` (= `shadow-elevation-card`).
- Status tints, text on a tint: `--color-{success,warning,error,info,neutral}-tint` with `--color-on-{…}-tint`, and the Tailwind colours of the same names (`bg-success-tint text-on-success-tint`). Success, warning and error are the brief's OKLCH values (light and dark; high contrast darkens or lightens the ink); info is the `primary-container` pair, neutral the filled field's. Every pair clears 4.5:1 in light, dark and `data-contrast="high"`.
- Graphite stays the dark theme: 13.0's ramp already is the brief's (ground L 0.215, card 0.255, filled field 0.30, secondary text 0.78, blue primary fill, `primary-container` tint); 13.1 names its layers.

**Components (`@nexub/react`, `@nexub/patterns`)**

- `Card` (default `variant="flat"`): `--color-card` on the ground, with `--color-card-edge` and `--elevation-card`. The dark top highlight is now part of the shadow, not a 1px gradient band.
- `Sidebar`: the sidebar (and its footer) sit on `--color-ground`. The active top `Sidebar.Item` is a card on it: card colour, `--elevation-card`, semibold. New `Sidebar.Item level="sub"`: indented, smaller, active as a `primary-container` tint; hidden in the icon rail. (`Sidebar.Group collapsible` / `open` / `onOpenChange` are from 12.2.)
- `SegmentedControl.Item`: `count` (a tabular, muted number after the label, part of the accessible name) and `tone="attention"` (the count as a `CountBadge`).
- `Badge variant="soft"`: the status tints (`neutral`, `info`, `success`, `warning`, `danger`). Product tones keep their containers.
- `Sparkline`: `tone` (`good`, `warning`, `danger`, `neutral`), which wins over `color`.
- `StatCard`: an in-flow card (`--color-card`, `--color-card-edge`, `--elevation-card`); its trend is still a `Sparkline`.
- New `DetailPanel` (alpha): a list with a side panel for the selected row. At 1024px and up the panel is 24–26rem wide and sticky (`--detail-panel-top`), with a heading and a close button; focus moves to the heading on open and back to the row on close, and Escape closes. Below 1024px it renders only the list: `useDetailPanelMode()` (`'split' | 'page'`), `onModeChange` and `DETAIL_PANEL_QUERY` tell the app to show the detail as its own page.

**Migration notes**

Nothing to change. What looks different:

- The `shadow-card` Tailwind utility is now the card lift (`--elevation-card`). It used to read the legacy `--shadow-card` variable (a 1px black ring and a small drop shadow), which keeps its value for `var(--shadow-card)` users. For the old look, use `shadow-[var(--shadow-card)]`.
- The README's Calm Depth rule changes: in-flow cards carry the faint card lift. This replaces 13.0's "no shadow on in-flow cards".
- Soft badges use the new tints: the success, warning and error inks are a coloured word rather than near-black.
- The active sidebar item is a card instead of the `secondary-container` pill. `--nav-active-bg` / `--nav-active-fg` still override it.
- `StatCard` loses its outline-variant border in light (the card edge is transparent there) and gains the card lift.
