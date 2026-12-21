---
'@nexub/react': minor
'@nexub/tokens': minor
'@nexub/patterns': minor
---

**13.2 Calm polish.** Calmer component defaults, so pages built from `@nexub/react` match the reference design with no app change. Colours and brand are unchanged; no theme or token values change (only the documented component-token defaults in `@nexub/tokens` follow the components); no public API is removed or renamed. Shipped as a minor by owner decision (look-only default changes, no prop, DOM or accessibility contract change).

**Visual changes (defaults)**

- `Button`: every variant is a pill (`rounded-full`). `md` (default) is 36px, 0 14px, 13.5px/600; `sm` 32px; `lg` 40px (for primary actions such as Create); `xl` 48px. Icon–label gap 6px. `tonal` is `surface-container` / `on-surface` with a `surface-container-high` hover (was `secondary-container`). `text` is `on-surface-variant` with a `surface-container` hover. `filled` keeps its colour. New optional vars `--button-tonal-hover-bg`, `--button-text-hover-bg`.
- `IconButton`: round; `md` 36px, `sm` 32px, `lg` 40px, `xl` 48px. `ghost` gets a `surface-container` hover, `subtle` is `surface-container` (hover `surface-container-high`).
- `Table`: cells 10px × 12px (was 16px all round); header 12px/600 `on-surface-muted` with 6px vertical padding (no fixed 40px height); row hover `surface-container-low`; selected rows `surface-container`; the header row has no hover. New vars `--table-cell-py` / `--table-cell-px` (fall back to `--table-cell-p`). The header no longer reads `--table-head-h`.
- `Badge`: a pill at every size (`--badge-radius` still overrides). `sm` is 24px, 12px/600, 0 9px. A `dot` next to a label is a 6px `currentColor` circle with a 6px gap. `variant="soft"` keeps the 13.1 status tints.
- `FilterChip`: pill; unselected has no fill, a 1px `outline-variant` border and `on-surface-variant` 13px/500; selected is `primary-container` / `on-primary-container` at 600. The whole 32px chip is the hit target.
- `Tabs` (`variant="line"`): triggers 44px, 0 10px, 14px/500 `on-surface-variant`; active `on-surface` at 650 with a 2px `on-surface` underline over a 1px `outline-variant` rule (was 3px primary). No layout shift when the weight changes. `--tabs-active-fg` and `--tabs-indicator` override.
- `SegmentedControl`: a `surface-container` pill track with 3px padding and 2px gap; items are 28px pills, the selected one `card` with `on-surface` text.
- `Sidebar`: items 36px with a 10px radius and an 18px icon; sub-items 32px, aligned to the parent's label; active is `selected` / `on-surface` at 600 (was a card with a lift); group labels 12px/600 `on-surface-muted`, sentence case; no gaps between groups; the footer lines up with the groups; the collapsed rail is 72px with centred 40px items. `--nav-active-bg` / `--nav-active-fg` still override.
- `Card variant="surface"`: `card` background, 1px `card-edge` border, 20px radius, no shadow (`--card-radius` overrides). The default `flat` is unchanged. `BentoGrid` tiles (`@nexub/patterns`) use it, so they get the 20px radius and card fill too.
- `PageHeader`: title 24/32 at 650, -0.015em; description `on-surface-variant`; actions on the title row, vertically centred. Below the `@xl` container width the actions sit between the title and the description.
- `AvatarGroup`: a 2px `card` ring around each avatar (was `surface`).

**New props and parts**

- `Table.Root bleed`: first and last columns get 32px outer padding, so a table can sit flush inside a panel and line up with its content.
- `Tabs.Trigger count`: a 12px/500 `on-surface-muted` count after the label, part of the accessible name ("Board 6"). New type `TabsTriggerProps`.
- `SegmentedControl.Item icon`: an icon before the label, or an icon-only 32px item (give it `aria-label`).
- `Sidebar.Top` (the Create slot, 12px above and below) and `Sidebar.Search` (a 36px search field with a `⌘K` hint; `shortcut`, input props pass through). New types `SidebarTopProps`, `SidebarSearchProps`.
- `AppShell.Content` (`AppShellContent`): one page panel on the ground (`card`, 20px radius, 32px sides, 28px top, 16px from the frame) with `header` and `toolbar` slots. `AppShell.Bleed` (`AppShellBleed`) lets a full-width section reach the panel's edges. New type `AppShellContentProps`.
- `PageHeader toolbar`: a wrapping row (12px gap) under the description for search, filter chips, sort and the view switch.
- `Heading size="page"` (24/32/650) and `size="section"` (15/22/650).
- `Avatar tone="neutral"`: initials on `surface-container-high` in `on-surface-variant`. Person colours stay the default.

**Migration notes**

Nothing to change. To keep a previous look: pass `size="lg"` to keep a 40px button, set `--table-cell-p: 1rem` for the old table padding, or set `--badge-radius`, `--card-radius`, `--nav-active-bg` / `--nav-active-fg`, `--tabs-indicator` / `--tabs-active-fg`.

**Component tokens (`@nexub/tokens`, documentation)**

`tokens/component/component.json` follows the new defaults: `button-tonal-bg` `surface-container`, `button-tonal-fg` `on-surface`, `button-text-fg` `on-surface-variant`, `badge-radius` `9999px`, `tabs-active-fg` and `tabs-indicator` `on-surface`, `nav-active-bg` `selected`. New: `button-tonal-hover-bg` (`surface-container-high`) and `button-text-hover-bg` (`surface-container`).
