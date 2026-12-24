# @nexub/react

## 13.3.0

### Patch Changes

- @nexub/icons@13.3.0
- @nexub/core@13.3.0

## 13.2.0

### Minor Changes

- 6961429: **13.2 Calm polish.** Calmer component defaults, so pages built from `@nexub/react` match the reference design with no app change. Colours and brand are unchanged; no theme or token values change (only the documented component-token defaults in `@nexub/tokens` follow the components); no public API is removed or renamed. Shipped as a minor by owner decision (look-only default changes, no prop, DOM or accessibility contract change).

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

### Patch Changes

- @nexub/icons@13.2.0
- @nexub/core@13.2.0

## 13.1.0

### Minor Changes

- 4af5b91: **13.1 platform refresh.** What the platform apps need for their UI refresh, so no app paints these itself. No breaking API changes.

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

### Patch Changes

- @nexub/icons@13.1.0
- @nexub/core@13.1.0

## 13.0.0

### Major Changes

- f1bbbc5: **13.0 Calm Depth components.** The web components move to the Calm Depth look (RFC_13.0.md). APIs stay backward compatible; the visual changes and one default below are breaking.

  **New**

  - `personHue(id)`: a stable person hue (1–8) for an id, the same on web and native. FNV-1a 32-bit over the UTF-8 bytes of the id, then `(h % 8) + 1`. `personHue('alice@nexub.com') === 5`.
  - `ListRow` (alpha): a conversation or inbox row with leading (Avatar), title, time, a secondary line and a trailing badge. 12px padding, 16px corners, no dividers; hover surface-container-high, selected `--color-selected`. `unread` (a number shows a `CountBadge`, `true` an 8px primary dot) turns the time on-primary-container and the second line on-surface. A button, a link (`href`) or an option (`role="option"`).
  - `CountBadge` (alpha): a 20px primary pill with on-primary text, 11px bold, 99+ cap, and an accessible "3 unread" label.
  - `MessageFile` (alpha: icon tile, name, size, download) and `MessageVoice` (alpha: play button, waveform, duration) for `MessageBubble variant="file"` and `variant="voice"`.

  **Changed**

  - **Avatar:** `person` gives the initials that person's hue (`--color-person-N-container`, N = `personHue(person)`). `ring="new" | "seen"` draws a story ring (2.5px with a 2.5px gap of `ringColor`). The status dot is no longer clipped: the avatar box no longer hides overflow and the image clips itself. The online dot is `--color-online` with a 2.5px ring of `ringColor` (default `var(--color-surface-container-low)`). Sizes are 22 / 32 / 40 / 48 / 58px (`xs` was 24, `xl` was 64).
  - **MessageBubble:** outgoing bubbles are `--color-bubble-out` with on-primary text (they were primary-container); incoming (`from="other"`) are surface-container-low in light and surface-container in dark (they were surface-container-high). 24px corners with a 4px tail corner, 72% wide at most (was 85%). New props: `variant` (`text`, `image`, `file`, `voice`), `grouped` (`first`, `middle`, `last`: a run shares one `time` under the last bubble), `time` and `reactions` (a pill over the bottom edge; hearts in `--color-like`). New `messages` string: `reactions` (MessageFile has `download`; MessageVoice `voiceMessage`, `play` and `pause`).
  - **Card:** in-flow cards are surface-container-low (was surface-elevated) with no border in light; dark gets a 1px `--color-edge` border and a top highlight. Light `flat` cards carry `--elevation-0-5`. `surface="glass"` stays for cards over media.
  - **NavigationRail:** the active pill is surface-container-low with `--elevation-0-5` in light and surface-container-highest in dark (was secondary-container), with on-surface icon; labels are label-sm.
  - **FilterChip:** selected is primary-container with on-primary-container and no border (was secondary-container).
  - **Fields:** `Input`, `Textarea` and `Select` are outlined on surface-container-low (was surface-container-lowest). New `variant="filled"` (surface-container, no border at rest, pill corners; 24px on Textarea) for search boxes and composers only. `SearchInput` defaults to `filled`; `PromptInput` is a filled composer (no border at rest).
  - **Primary as text:** links (`Link`, `Button variant="link"`, the base `a` style), active tabs, the MessageBubble Retry, feedback thumbs, MessageCard toggle, Stepper's current step, RadioCard's checked icon, AgentAvatar's glyph, DataTable's active filter, EventCalendar's current day, FileUpload, ChartTable, KycPage and the floating label use `--color-primary-text`. Fills, borders and focus stay `--color-primary`.

  **Breaking: `ThemeProvider` defaults to Calm.** `defaultExpression` now defaults to `'calm'` (it was `'vivid'` from 5.0). Vivid (`@nexub/themes/vivid`) is for marketing surfaces only.

  **Migrating**

  - Marketing sites that want Vivid: pass `defaultExpression="vivid"` to `ThemeProvider` (or set `data-expression="vivid"` on `<html>` in server HTML) and import `@nexub/themes/vivid`.
  - Vivid tokens in product UI: `vivid-gradient` → `--color-primary`; `vivid-ring` → `Avatar ring="new"`; `vivid-glow` → none (remove it); hand-made story rings → `Avatar ring`.
  - Text or icons that used `var(--color-primary)` on a surface → `var(--color-primary-text)`.
  - Avatars in fixed-size slots: `xs` is now 22px and `xl` 58px. The story ring draws 5px outside the box; leave room for it.
  - Search and composer fields you built from `Input`: pass `variant="filled"`. Form fields keep the outlined default.
  - Snapshot tests of MessageBubble, Card, NavigationRail, FilterChip and fields will change.

### Patch Changes

- Updated dependencies [c54be2d]
- Updated dependencies [1761679]
  - @nexub/core@13.0.0
  - @nexub/tokens@13.0.0
  - @nexub/icons@13.0.0

## 12.10.2

### Patch Changes

- 2765253: `ThemeProvider` no longer removes the `data-theme` that `ThemeScript` set while the page hydrates. Its first pass applied the default theme (`system`, which removes the attribute) before the stored choice. When the re-render that restored it suspended on a lazy chunk, a saved theme that differs from the system setting flipped until the chunk arrived.
  - @nexub/icons@12.10.2
  - @nexub/core@12.10.2

## 12.10.1

### Patch Changes

- c82ba07: Smaller `Drawer`, `Popover`, `Dialog`, `AlertDialog`, `CommandPalette`, `Heading`, `HelperText`, `Label`, `EyebrowChip`, `Countdown` and `Kbd` entries, same behaviour: the bundled vaul (Drawer, Sheet) is minified with terser, the modal and the floating surface styles load separately, and the text components no longer load the field styles.
  - @nexub/icons@12.10.1
  - @nexub/core@12.10.1

## 12.10.0

### Minor Changes

- e4d2e72: 12.10 prop types.

  - **`@nexub/react`**: `SelectRootProps`, `SelectTriggerProps`, `SelectContentProps`, `SelectItemProps`, `TooltipProps`, `DialogRootProps`, `AlertDialogRootProps`, `AlertDialogContentProps`, `TabsListProps`, `RadioGroupRootProps`, `ComboboxInputProps`, `ComboboxListProps`, `DropdownMenuIndicatorProps`, `ContextMenuContentProps`, `MenubarContentProps` and `StepperStatus` are now exported from the package root (and from `@nexub/react/<Component>`), so wrappers can type their props without `React.ComponentProps<typeof …>`.
  - **`@nexub/patterns`**: `ContentBoundaryProps` (`errorFallback` and `onError`, which `PageFrame` takes) is now exported from the package root.

### Patch Changes

- 8333907: Text keeps the line height of its size again when the app has tailwind-merge 3.7.1 or later installed. 3.7.1 stopped letting a text size class (`text-sm`, `text-body-md`) replace an earlier `leading-*` class, so some components (fields, checkboxes, choice lists, page templates) rendered tighter text. `cn()` now keeps that rule for every 3.x version, and `@nexub/react` requires `tailwind-merge` ^3.7.1.
- Updated dependencies [a76d815]
- Updated dependencies [96b4260]
  - @nexub/icons@12.10.0
  - @nexub/core@12.10.0

## 12.9.0

### Minor Changes

- 220a55b: `DropdownMenu.Content` now renders in a portal by default; pass `portal={false}` for the old in-place rendering. A menu opened inside a table's scroll box (`overflow-x-auto`) or any other `overflow` parent is no longer clipped or drawn over the rows. This is a fix shipped in a minor: the owner approved the default change for 12.9 (an exception to the "defaults change only in a major" rule, for this change only).

  - New props on `DropdownMenu.Content`: `portal?: boolean` (default `true`) and `container?: HTMLElement | null` (the element the portal renders into, default `document.body`).
  - `DropdownMenu.Portal` is still exported. Wrapping `Content` in it keeps working and does not portal twice; the wrapper is now optional.
  - Submenus (`SubContent`) render inside the portalled menu as before. The `sheet` bottom sheet below `md` is unchanged.
  - Theming: like `Select`, a portalled menu leaves a theme scope set on a block inside the page (`data-theme` or `data-product` on a wrapper, not on `<html>`) and takes the page's theme. To keep a scoped theme, pass `container` (an element inside the scoped wrapper) or `portal={false}`.
  - Tests that looked for the open menu inside the render container should query `document` / `screen` instead.

- 83fad5e: 12.9 WorldMap.

  - **`@nexub/react`**: new `WorldMap` (`alpha`), a dotted world map with one dot per country, sized by value: `<WorldMap points={[{ country: 'SG', value: 42, label: '42 tenants' }]} onSelect={(code) => …} />`. `country` is an ISO 3166-1 alpha-2 code; dots grow on a square-root scale, and hover or focus shows the flag, the country name (from `Intl.DisplayNames` in the provider locale) and the label or `formatValue(value)`. Every point is in the tab order with a name, Enter and Space call `onSelect`, and a visually hidden table lists every country. Unknown codes are skipped with a warning in development. No geo library: the land is a precomputed grid from Natural Earth (public domain), about 2 kB gzipped. Strict-CSP safe, light and dark, any `data-product`.
  - **`@nexub/core`**: `worldMap` ("World map") and `worldMapCountry` ("Country") messages, to translate WorldMap's name and table heading.
  - **Native parity:** gap. `@nexub/react-native` has no WorldMap yet; on phones, list the countries and counts.

### Patch Changes

- Updated dependencies [220a55b]
- Updated dependencies [83fad5e]
  - @nexub/icons@12.9.0
  - @nexub/core@12.9.0

## 12.8.0

### Minor Changes

- eb4c186: Smaller published JavaScript, with no change to any export, type or behaviour:

  - `@nexub/react`, `@nexub/patterns`, `@nexub/marketing`, `@nexub/diagram`, `@nexub/core`, `@nexub/icons` and `@nexub/tokens` ship their JavaScript minified, with a source map beside every file (`.js.map`, which includes the source). Stack traces and debuggers show the original TypeScript. Gzipped, the `@nexub/react` main entry is 18% smaller, `@nexub/patterns` 19%, `@nexub/diagram` 25%, `@nexub/core` 14% and `@nexub/tokens/seed` 54%.
  - Nothing else changes: the same files and entry points (one module per component, so tree-shaking works as before), `'use client'` where it was, the `/* @__PURE__ */` annotations written in the source (every icon, the phone country table), property names, function and component names, and the type declarations.
  - `@nexub/tokens/css/rem` (empty since 3.0) keeps a one-line comment instead of two.

### Patch Changes

- Updated dependencies [ed2153b]
- Updated dependencies [eb4c186]
  - @nexub/core@12.8.0
  - @nexub/icons@12.8.0

## 12.7.0

### Patch Changes

- @nexub/icons@12.7.0
- @nexub/core@12.7.0

## 12.6.0

### Minor Changes

- 0f3c2d9: **Token tiers complete** (12.6, closes R3): reference tokens → semantic roles → component tokens, each tier aliasing the one before it. No token value changes.

  - Chip joins the component tier: `--chip-neutral-bg`, `--chip-neutral-fg`, `--chip-neutral-border` (the neutral tone) and `--chip-radius`. Like every component token they are unset by default and fall back to the role Chip used before, so nothing changes until you set one.
  - `@nexub/tokens/json/component` now names the docs pages that read each group (`$extensions["dev.nexub"].docs`), and each covered component's docs page has a generated "Design tokens" section listing its tokens and the role each one aliases. The Tokens foundations page explains the three tiers.
  - Native parity gap: `@nexub/tokens/native` has no component tier yet (native components read the semantic roles directly); its output is unchanged.

### Patch Changes

- @nexub/icons@12.6.0
- @nexub/core@12.6.0

## 12.5.0

### Patch Changes

- Updated dependencies [de6e21f]
- Updated dependencies [2ad26d7]
  - @nexub/core@12.5.0
  - @nexub/icons@12.5.0

## 12.4.0

### Minor Changes

- 0164c75: **Agent parts** (12.4) in AgentKit. Every new prop is optional; without them each part renders as before.

  - `ToolCall`: `duration` (ms, shown as "1.2 s"), `error` (shown as text in the failed state, and a failed call with an error starts open), `onRetry` (a Retry button when failed), `defaultOpen` and `messages`. The status badge is a polite live region, so Running → Done is announced without moving focus. Without `onRetry` ToolCall is still a server component.
  - `ApprovalCard`: an edit path (`args` shown as JSON, plus `onEdit(args)` adds Edit, then "Approve with changes"), a pending state while a promise from `onApprove` / `onDeny` / `onEdit` runs (or while `pending` is set), a controlled `outcome` (`'approved' | 'edited' | 'denied' | null`), and focus that moves to the card when the choice resolves. The card is now a group named by its title.
  - `DiffView`: `lineNumbers` counts old and new lines from each `@@ -a,b +c,d @@` header (hidden from screen readers), and `messages` for the screen-reader prefixes.
  - New `DiffReview` (beta): a list of files, each a collapsible DiffView with Accept / Reject toggles (`onAccept(file)`, `onReject(file)`, controlled `decisions` or `defaultDecisions`, `onDecisionsChange`) and a polite summary ("1 accepted, 0 rejected, 2 to review").
  - `@nexub/core`: new English messages for these parts (`toolCallStatus`, `toolCallInput`, `toolCallOutput`, `toolCallError`, `toolCallDuration`, `approvalApprove`, `approvalDeny`, `approvalEdit`, `approvalApproveEdited`, `approvalArgs`, `approvalPending`, `approvalOutcome`, `diffAdded`, `diffRemoved`, `diffLineCounts`, `diffAccept`, `diffReject`, `diffAcceptFile`, `diffRejectFile`, `diffDecision`, `diffReviewSummary`). ToolCall and DiffView render on the server, so they read these defaults and their `messages` prop rather than NexubProvider; ApprovalCard and DiffReview follow NexubProvider.

  **Parity gaps (planned for 12.5):** `@nexub/react-native` has no AgentKit parts yet, so ToolCall (`duration`, `error`, `onRetry`, `defaultOpen`), ApprovalCard (edit path, pending, `outcome`, focus after a choice), DiffView `lineNumbers` and DiffReview are web-only for now.

- 0d79efa: **Streaming table and form states** (12.4), for when an agent is producing the data. All props are optional; without them both components render exactly as before.

  - `DataTable` `streaming`: rows can keep arriving. A skeleton row trails the last row (hidden from screen readers), the table is `aria-busy`, a polite live region announces the row count at most every 3 seconds (not once per row) and "Done. N rows" when `streaming` turns off. Rows that arrive meanwhile enter with the 12.3 `enter` motion preset (instant under reduced motion). Sorting and selection keep working. Before the first row, the skeleton row shows instead of the empty state.
  - `FormField.Root` `streaming`: an agent is filling the field. The control gets `aria-busy` and a calm shimmer (none under reduced motion) and stays editable; pass the value as text arrives.
  - `FormField.Root` `generated`, with optional `onAcceptSuggestion` and `onClearSuggestion`: a "Suggested" mark beside the label, read as part of the control's description (no live region), with accept and clear buttons when the handlers are set. Editing the value, accepting or clearing removes the mark; turning `generated` off and on shows it again.
  - `@nexub/core`: new English messages `rowsSoFar`, `rowsDone`, `suggested`, `acceptSuggestion` and `clearSuggestion`.

  **Parity gaps for 12.5:** `@nexub/react-native` doesn't have `DataTable` `streaming` or the `FormField` `streaming` / `generated` states yet. Both are web-only for now.

### Patch Changes

- Updated dependencies [0164c75]
- Updated dependencies [0d79efa]
  - @nexub/core@12.4.0
  - @nexub/icons@12.4.0

## 12.3.0

### Minor Changes

- 5b010e4: **Charts that tell a story** (12.3) on `LineChart` and vertical `BarChart`. All three props are optional; without them a chart renders exactly as before.

  - `annotations`: a labelled point (`{ at: 'Feb', label: 'Launch' }`, add `series` to dot that value) or a shaded range (`{ at: 'Apr', to: 'May', label: 'Promo' }`).
  - `change`: a callout above the plot such as "Up 12% (+$1,200) since March", comparing two points. The amount goes through the series' `valueFormat` (then the chart's), the percentage through `Intl` in `change.locale`. Rises are shown in the success colour and falls in the error colour (`invert` for costs and churn); `text` replaces the sentence for translation.
  - `referenceLines`: a labelled horizontal line at a value (target, average), which widens the axis to stay in view, or a vertical line at a category (`axis: 'category'`). `tone` colours the line only.
  - Every note is also text: the callout and a visually hidden "Chart notes" list describe the figure (`aria-describedby`). Labels read correctly in RTL and use theme tokens in light and dark. The product accent still stays out of charts.
  - `@nexub/core`: new English messages `chartChange`, `chartNotes`, `chartAnnotation` and `chartReferenceLine`.

  **Parity gap:** `@nexub/react-native` has no chart components yet (the native Chart twin is planned for 12.5), so `annotations`, `change` and `referenceLines` are web-only for now.

- 5f4db9c: `Illustration` gets a `success` kind, so the spot illustrations now cover empty, error, offline and success states. It follows the theme, dark mode and forced colours, and stays decorative unless you give it a `title`.
  `Illustration` for React Native: the same eight kinds, `size` and `title` as on the web, drawn with react-native-svg in the theme's colour roles. It is hidden from VoiceOver and TalkBack unless you give it a `title`.
  React Native `EmptyState`, `ErrorState` and `ResultScreen` take an optional `illustration` (for example `<Illustration kind="success" />`) that replaces the icon disc. Without it they look the same as before.
- c9a48cb: Motion presets by intent: `enter`, `exit`, `emphasis`, `success` and `attention`, each an alias of a spring token. `@nexub/tokens` adds `--motion-preset-<intent>-easing` / `-duration`, Tailwind `ease-<intent>` / `duration-<intent>`, `tokens.motion.preset` and `native.motion.preset`.
  `@nexub/themes` adds utility classes `nx-motion-enter`, `nx-motion-exit`, `nx-motion-emphasis`, `nx-motion-success` and `nx-motion-attention` (part `motion-presets`); under `prefers-reduced-motion` enter and exit land at once and the rest don't move. Overlays, the shake, the count tick, the success check and the signature Switch thumb now read their preset (same springs, no visible change).
  `@nexub/react`: Switch and Toast now use the matching presets (same springs, no visible change).
  `@nexub/react-native` adds `nxPreset(intent)` (a `withSpring` config that follows Reduce Motion), the `MotionPreset` type, a `success` haptic token and `presetHaptic` (emphasis → selection, success → success, attention → warning). New opt-in `haptic` on `Banner` and on `toast({ … })` plays the tone's haptic (success, warning, or the error haptic for danger), off by default and silent when the user turned haptics off or the platform has none. Toast and Dialog springs now read `nxPreset('enter' | 'exit')` (same values).

### Patch Changes

- Updated dependencies [5b010e4]
  - @nexub/core@12.3.0
  - @nexub/icons@12.3.0

## 12.2.0

### Minor Changes

- 37bb587: `AgentAvatar` (beta): an AI agent's avatar, so an agent never looks like a colleague. A rounded-square app tile with a small sparkle in the bottom inline-end corner, in the same sizes as `Avatar`. Takes `icon` (the app glyph) or `src`, `name`, `size` and an optional `category` colour; screen readers hear "Payhub agent, AI agent" (new `aiAgent` message).

  `AgentBadge` (beta): a soft `Badge` with a leading sparkle for an agent's chat header ("AI on your own key", "Buttons only"). Takes `icon`, `tone`, `category` and `size`.

- 90dbaa3: 12.2 Platform requests: menus, shell and sidebar.

  - **`DropdownMenu.RadioItem` / `CheckboxItem` `indicator="end"`:** the selected tick sits at the inline end (mirrors in RTL) and the leading slot goes away, so an icon can lead each label, as in a Light / Dark / System theme menu. Default `'start'` is unchanged.
  - **`AppShell.Main` is now `relative`:** absolutely positioned children and sr-only labels stay inside the main area instead of escaping to the page.
  - **`Sidebar.Group collapsible`:** the group label becomes a button (`aria-expanded`, `aria-controls`, a turning chevron) that folds its items away, with `defaultOpen` (default `true`) or controlled `open` / `onOpenChange`. Respects reduced motion; in the icon rail groups stay open and the toggle is hidden.

- 605f865: MessageBubble: `avatar` now works on your own messages (`from="user"`) and sits at the inline end, mirroring the assistant's. The accessible name stays "You said".
  MessageBubble: `collapse={lines}` clamps a long message with a fade and a built-in "Read more" / "Show less" toggle (`aria-expanded`), shown only when the content is taller than the clamp.
  New `MessageCard` (beta): a bordered block inside a bubble with `title`, `status`, `fields` (label/value pairs, two columns on wide cards), `body`, `actions` (one filled button at most, extras in a "More actions" menu past two), `maxHeight` with "Show all", and a `done` line with a `SuccessCheck`.
  New `Highlight` (beta): an inline span for amounts, dates and statuses in running text, in six tones (`neutral`, `primary`, `success`, `warning`, `error`, `info`), AA in both themes.
  New messages `readMore`, `showLess` and `showAll` (English defaults) in `NexubMessages`.
- 9a3459e: `OrgChart`: `zoomable` adds a zoom toolbar (zoom out, level, zoom in, fit), pinch, ctrl/⌘ + wheel, drag to pan and + / - / 0 keys (`zoom`/`defaultZoom`/`onZoomChange`, `minZoom`/`maxZoom`, 0.25–2), and `stackAbove={n}` stacks a node's reports in a compact column when it has more than `n`, so wide teams fit without changing the tree semantics. New messages: `orgChartZoom`, `orgChartZoomIn`, `orgChartZoomOut`, `orgChartZoomFit`, `orgChartZoomLevel`.

  `EventCalendar`: `color` on an event (and on a legend item) takes any brand colour (hex, rgb(), hsl(), oklab(), oklch()) and stays readable in light and dark: the container is mixed into the surface and the text picked for 4.5:1 contrast. It wins over `tone`; an unreadable colour keeps the tone and warns in development.

- 69613f1: 12.2 PromptInput: slash commands and quick replies.

  - **`commands` and `onCommand(value, args)`:** typing `/` opens the commands (`CommandListItem[]`, with `shortcut` keys) in a list above the field, filtered as you type. ↑/↓ move, Enter or Tab picks, Esc closes and keeps the text. `/remind tomorrow 9am` + Enter calls `onCommand('remind', 'tomorrow 9am')`; uncontrolled input then clears. Text that matches no command submits as usual. The field is a combobox only while the list is open, and the list loads on the first `/`.
  - **`chips`:** a quick-reply row above the field (e.g. `Button size="sm" variant="tonal"`), labelled "Suggestions". On a phone it scrolls sideways with snap and edge fades instead of wrapping.
  - **Messages:** `promptSuggestions` ("Suggestions") and `promptCommands` ("Commands") in `NexubMessages`.

### Patch Changes

- Updated dependencies [37bb587]
- Updated dependencies [f275efa]
- Updated dependencies [605f865]
- Updated dependencies [9a3459e]
- Updated dependencies [69613f1]
  - @nexub/core@12.2.0
  - @nexub/icons@12.2.0

## 12.1.0

### Minor Changes

- b3bc381: 12.1 Performance: load only the CSS your components use (opt-in). Guide: `/getting-started/css-size`.

  - **`@nexub/themes/base-lean` and `/core-lean`:** `base` and `core` without the CSS of particular components (drawer, charts, Aurora, Celebrate, dialog surfaces, sheet, reorder and 16 more). Each of those is now `@nexub/themes/parts/<name>.css`. `base` and `core` still load every part, in a new order: global rules first, then the parts. Nothing else changes for apps that keep them.
  - **`nexub-usage --css <file>`** (`@nexub/tokens`): writes the parts and the `@source` lines for the components an app imports from `@nexub/react`, `@nexub/patterns` and `@nexub/marketing`, following each one to the files it uses. `--check` fails CI when the file is stale.
  - **`nexub-usage --prune <css> --js <code>`:** after the build, removes the Nexub custom properties that no stylesheet or script names. Only Nexub's own properties, never the app's.
  - **`dist/css-manifest.json`** in `@nexub/react`, `@nexub/patterns` and `@nexub/marketing` (exported as `./css-manifest.json`): what `--css` reads.
  - A typical page (15 components) goes from 43.5 kB to 21.2 kB gzip. CI checks it stays under 21.9 kB (`pnpm check:css-page`).

- 1195dd9: Fix: `IconPicker` caused a hydration mismatch (React error #418) when a server-rendered page showed a value. The server had the icon set cached, but the browser hadn't loaded it yet. Hydration now matches the server HTML, and the icon appears as soon as the set loads. A picker mounted later still shows cached icons at once.
- 09ea8df: 12.1 Performance: every component works with the React Compiler. CI runs the full `@nexub/react` suite on compiled components (`pnpm --filter @nexub/react test:compiler`). Fix: with the compiler on, a DataTable row kept its old cells after selection, and a tree row its old expand state, because TanStack Table changes its row objects in place. The two functions that read them now opt out with `'use no memo'`.
- 47befaa: 12.1 Performance: long option lists render only the rows in view. `MultiSelect`, `CommandList` (so `CommandPalette` too) and `ComboboxField` / `ComboboxPicker` (so `CurrencySelect` too) window their options above 100 (`virtualizeAbove` sets the threshold). Nothing else changes for the user:

  - Search uses cmdk's own ranking, and groups stay in the order cmdk gives them.
  - Arrow keys, Home, End and Page Up/Down move over the whole list. CommandList still loops.
  - Screen readers hear each option's place in the whole list (`aria-setsize`, `aria-posinset`) and the active option (`aria-activedescendant`).
  - A group whose heading has scrolled out keeps its name for screen readers.
  - Native lists are FlatLists already, so the native twins don't take the prop.

### Patch Changes

- @nexub/icons@12.1.0
- @nexub/core@12.1.0

## 12.0.0

### Major Changes

- 286e99b: 12.0, the clean break (RFC 12.0). Guide: `/getting-started/migrating-to-12`. `npx nexub-migrate --rules changes-in-12` rewrites what it can and reports the rest.

  - **Breaking: one `nexub` cascade layer.** `@nexub/react/styles.css`, `@nexub/patterns/styles.css`, `@nexub/marketing/styles.css`, `@nexub/diagram/styles.css` and `@nexub/diagram/theme.css` put every style under `nexub` (`nexub.theme`, `nexub.base`, `nexub.components`, `nexub.utilities`) instead of Tailwind's own layer names. Name it in your CSS so the import order stops mattering: `@layer theme, base, nexub, components, utilities;` in a Tailwind v4 app, `@layer nexub;` first without Tailwind. `@nexub/react/styles.nexub-layer.css`, the 11.9 opt-in name, is now the same file and stays in 12.x.
  - **Deprecated: the Tailwind v3 compatibility defaults** in `@nexub/react/styles.css` (bare `border` colour, placeholder colour). Kept in 12.x, removed in 13.0. Set the ones you rely on in your own `base` layer.
  - **27 components promoted to stable**, each used in production by at least two products: ActionBar, BarChart, CheckboxCard, DateTimePicker, DonutChart, EventCalendar, Funnel, Gauge, Heatmap, Kanban, KpiTile, LineChart, MessageBubble, MoneyInput, MultiSelect, PromptInput, RadioCard, SavedViews, Sortable, SplitButton, Stepper, ThinkingIndicator, TimePicker, TreeView, and the ErrorSummary, Conversation and ListDetail patterns. No API change.
  - **Breaking: `Stepper current={-1}` removed** (deprecated in 11.4). Give the steps `status: 'complete'`. A negative `current` throws in development and counts as `0` in production.

### Patch Changes

- @nexub/tokens@12.0.0
- @nexub/icons@12.0.0
- @nexub/core@12.0.0

## 11.9.0

### Minor Changes

- ed69a75: 11.9 Alpha → beta prep, and RFC 12.0 (ROADMAP_12.x.md).

  - **`@nexub/elements`, new:** `<nx-select>`, `<nx-combobox>` (async `onsearch`, stale answers dropped, `allow-custom`) and `<nx-phone-input>` (E.164 form value, the same phone rules as React). All form-associated, with `invalid` on every field. One element at a time: `@nexub/elements/define/<name>`.
  - **Screen-reader pass, automated half** (`A11Y_REVIEW.md` in each package; the human VoiceOver / NVDA pass follows before beta):
    - **Diagram:** connections are named by their node titles and share one Tab stop. Node order follows the layout. A focused connection can be deleted. Repeated announcements are read again, and a delete names what went.
    - **`<nx-date-picker>`:** no sideways scroll at 320px. Focus goes back to the field at once. The month is announced only when it changes, and the calendar button carries the field's name.
  - **`@nexub/react`:** opt-in `@nexub/react/styles.nexub-layer.css`, every style in one `nexub` layer, as RFC 12.0 proposes for `styles.css`. Load it first, or declare `@layer nexub;`, and app CSS always wins. Fix: the deprecated `Stepper current={-1}` marks the last step complete too.
  - **`@nexub/core`:** `choiceFieldMessages`, `invalidPhone`, `phoneCountryOf(locale)` (React PhoneInput uses it), and the diagram edge messages.
  - **`@nexub/tokens`:** `nexub-migrate --rules changes-in-12` (opt-in until 12.0).
  - **`@nexub/patterns`:** the README no longer points Tailwind 3 apps at the preset removed in 4.0.
  - **RFC 12.0** (`RFC_12.0.md`) is open for comment. Nothing breaking ships until it is accepted.

### Patch Changes

- Updated dependencies [ed69a75]
  - @nexub/core@11.9.0
  - @nexub/icons@11.9.0

## 11.8.0

### Patch Changes

- Updated dependencies [78896f2]
  - @nexub/core@11.8.0
  - @nexub/icons@11.8.0

## 11.7.0

### Patch Changes

- 10ed9e3: 11.7 Quiet release: nothing flaky (ROADMAP_12.x.md). No new components; the follow-ups 11.6 left open, and the release rules for 12.x.

  - **`@nexub/react`**: DatePicker `granularity="month"` cells show the full month name ("March", not "Mar"), so each cell's accessible name ("March 2026") starts with its visible text (WCAG 2.5.3 Label in Name). French short months ("janv.") were not a part of the long name at all. Same as `<nx-date-picker>`.
  - **`@nexub/core`**: `dateFieldMessages`, the date field strings on their own. `NexubMessages` gains optional `diagram…` keys (`diagramShowAsList`, `diagramConnectTo`, … `diagramMinimap`) for `@nexub/diagram`.
  - **`@nexub/diagram`**: `DiagramCanvas` reads its strings from `NexubProvider` `messages`, so a translated provider covers the canvas with the rest of the app. Its `labels` prop still wins; the English defaults stay in `@nexub/diagram`.
  - **`@nexub/elements`**: the date picker strings come from `@nexub/core` (`dateFieldMessages`), the same source as React's, instead of a copy. No visible change.
  - **`@nexub/patterns`**: each page template ships only its own default strings, not every template's: template entries are 1.5–2.1 kB gzip smaller. `defaultPageTemplateMessages` and `usePageMessages` are unchanged.
  - **Native parity:** none needed. The changed strings and templates are web only.
  - **Release rules (repo, not packages):** a test that passes only on retry, or a run that passes only after a rerun, opens a `flake` issue; an open one blocks the production release, and so does a staging head under 48 hours old. Lighthouse also runs on mobile emulation (warn only until 12.1).

- Updated dependencies [10ed9e3]
  - @nexub/core@11.7.0
  - @nexub/icons@11.7.0

## 11.6.0

### Patch Changes

- 07007f9: 11.6 Diagrams and web components: two new packages at `alpha`, which close the last two platform gaps, #34 and #36 (ROADMAP_11.x.md). Both RFCs were accepted with changes on 2026-11-22 (#713, #712).

  - **`@nexub/diagram`** (#34, new, RFC #713): `DiagramCanvas` and `DiagramNode` on React Flow (`@xyflow/react` ^12.10, a peer dependency, so only apps that draw diagrams pay for it). Themed on the tokens (light, dark, forced colours, product accents). Keyboard access: arrow keys move focus between nodes, Alt+arrows move the focused node, C opens a "Connect to…" menu that makes an edge without dragging, Delete removes; moves and connections are announced. `layout="left-right" | "mind-map"` with the pure `layoutTree` and `layoutLayers` helpers (no layout dependency), `readOnly`, `minimap`, `controls`, a node `tone` (`good`, `warning`, `danger`) and a "Show as list" text alternative. Import `@nexub/diagram/styles.css`.
  - **`@nexub/elements`** (#36, new, RFC #712): form-associated web components for pages without React. `<nx-number-input>` has the 11.1 NumberInput rules (can be empty, half-typed values kept while focused, `min`/`max` on blur, `step="any"`). `<nx-date-picker>` takes `YYYY-MM-DD`, `YYYY-MM` or `YYYY` with `granularity`, `min`, `max`, a calendar dialog and a bottom sheet below 768px. A plain `<form>` posts their values, `form.reset()` resets them, and `required` and range limits take part in validation. They are themed by the same token variables, so `@nexub/themes` with `data-theme` and `data-product` applies. No framework and no runtime dependencies: load `@nexub/elements/define.js` from a CDN, or import the classes from `@nexub/elements`.
  - **`@nexub/core`**: the number rules (`parseNumberDraft`, `clampNumber`, `formatNumberValue`, `stepNumber`, `numberKeyTarget`) and date-value helpers (`parseDateValue`, `formatDateValue`, `dateRangeStatus`, `firstDayOfWeek` and more), shared by `@nexub/react` and `@nexub/elements` so they can't drift.
  - **`@nexub/react`**: NumberInput and the DatePicker period parsing use the shared core rules. No behaviour change.
  - **Native parity:** none. Native has no diagram editor (mobile shows the list view), and native apps use `@nexub/react-native` fields.
  - **The platform can delete** the Mind mind-map canvas, the Command Hub Studio workflow canvas, and the native `<input type="number">` and `<input type="date">` on the Forms respondent pages.

- Updated dependencies [07007f9]
  - @nexub/core@11.6.0
  - @nexub/icons@11.6.0

## 11.5.0

### Minor Changes

- 826dba3: 11.5 Conversations, lists, chrome and the last P4s. Closes the platform gaps #18, #19, #20, #21, #28, #29, #35, #37 and #38 (ROADMAP_11.x.md). Additive and opt-in; no default changes. The web components (#36, `@nexub/elements`) wait for their RFC (#712).

  - **PromptInput and chat parts** (#18): PromptInput `sendLabel` (a visible label), `submitOn="mod-enter"` (Enter adds a line, Cmd/Ctrl+Enter sends, with a hint), `hint` and `error`. MessageBubble `from="other"` with a `name` and `meta` header for group threads; MessageActions `actions` for custom actions. Conversation `maxHeight`: it sizes itself in normal flow without a fixed-height parent.
  - **SavedViews** (#19): `onSave`, `onUpdate`, `onDelete` and the new `onRename` may return a promise (busy, and its error shown); `confirmDelete`; `defaultView`; `maxLength`.
  - **TreeView** (#20): `renderActions` (row actions that never shift the row), `trailing` meta, link nodes (`href`, Cmd/Ctrl-click opens a tab), `onActivate` separate from selection (Enter, double-click), and `ref.scrollToNode(id)`.
  - **ActivityFeed** (#21): `timestamp` as a `Date` in `<time dateTime>` with a relative text and a full-date tooltip; `actions`; `tone`; `ActivityFeed.Group` headers; title and description no longer force `<p>`.
  - **NavigationRail** (#28): `orientation="bottom"`, a phone tab bar; `badge` (a count or a dot) with an accessible label.
  - **InlineEdit** (#29): `size` up to `headline`, `as` (a heading, `Sheet.Title`), `maxLength` with a counter.
  - **OrgChart** (#35, new): cards with photo, name and role on the TreeView data shape, expand and collapse, keyboard navigation as a tree, and a TreeView on narrow screens.
  - **Layout polish** (#37): Alert `title` and AuthCard `description` take any content; AuthCard `logoAlign`; `Breadcrumb.Section` (a plain section; in `Breadcrumb.Trail` an item before the last with no `href` renders as one instead of a link with no target); PageHeader `eyebrow`; Dialog.Content `maxHeight`; `Collapsible.Trigger variant="default"` (a styled row with a chevron); DashboardPage's headline figure can be a count, not only money.
  - **Tokens** (#38): spacing `88` (22rem) and `104` (26rem); Tailwind `perspective-near` / `-normal` / `-far`, `shadow-glow-brand` (follows the product accent), and `w-zoom-105` / `110` / `125`.
  - **Native parity:** none of these props are on the native twins yet (native NavigationRail is already a bottom bar; native Alert and lists keep their current API).
  - **The platform can delete** these stopgaps and hand-built screens: the Go phone bar, the org chart SVG, admin-ui's chat header and tree row actions, the `max-h-[26rem]`, `w-[22rem]` and 3D one-offs, and the hand-made Collapsible triggers.

### Patch Changes

- Updated dependencies [826dba3]
  - @nexub/core@11.5.0
  - @nexub/icons@11.5.0

## 11.4.0

### Minor Changes

- a628cc5: 11.4 Boards, steps and calendars. Closes the platform gaps #12, #13, #14, #22 and #24 (ROADMAP_11.x.md). Additive and opt-in; no default changes. The diagram canvas (#34, `@nexub/diagram`) waits for its RFC (#713).

  - **Kanban** (#12): `readOnly` (no drag handles), `canMove({ item, from, to })` refuses a drop before it lands (a WIP limit), `dropTargets` outside the columns (Archive, Trash; the keyboard reaches them after the last column), `renderColumnHeader` and `renderColumnFooter` (a WIP badge, quick add), swimlanes (`lanes` + `getLane`), card `getTone`, `columnWidth`. `onChange` gets a second argument naming the moved card and where it went.
  - **Stepper** (#13): per-step `status`: `complete`, `current`, `upcoming`, `error`, `warning`, `skipped`, `cancelled` (named as in StatusSteps, read after the label); `description` takes any content; `actions` under a step. **Deprecated:** `current={-1}` meaning "every step done", removed in 12.0. `npx nexub-migrate --rules deprecated-in-11` reports it (a new rule, on by default).
  - **EventCalendar** (#14): `onEventMove` to drag an event to another day or time, with a keyboard alternative (Alt+Arrow, then arrows, Enter) and announcements; `editable: false` per event; `renderDayAction` (per-day add); `eventActions`; `legend`.
  - **Sortable** (#22): `layout="grid"` (2D keyboard moves), `disabled` and per-item `isLocked`, `variant="flat"`, items without an `id` (stable keys), and `Sortable.Group` / `SortableGroup` for moves between lists. The shared reorder hook gains `canMove`.
  - **ResourceTimeline** (#24, new): one row per person and days across, cells from `getCell` with tones, `onCellActivate` for the app's own editor (a grid with arrow-key navigation), footer and row totals, weekends shaded, today marked. Reference screens: People rosters, PayHub team leave.
  - **Native parity:** the native Stepper, Kanban, calendar and lists have none of these props yet; no native twin of ResourceTimeline.
  - **The platform can delete** these stopgaps and hand-built screens: the Command Hub calendar's drag layer, the Leap day list actions, the roster grid, admin-ui's sortable grid and its read-only board, and the `current={-1}` workarounds.

### Patch Changes

- Updated dependencies [a628cc5]
  - @nexub/core@11.4.0
  - @nexub/icons@11.4.0

## 11.3.0

### Minor Changes

- b27bea2: 11.3 Dashboards tell the truth. Closes the platform gaps #11, #16, #23, #25, #26 and #32 (ROADMAP_11.x.md), and opens the RFCs for `@nexub/elements` (#712, gap #36) and `@nexub/diagram` (#713, gap #34). Additive and opt-in; no default changes.

  - **Charts** (#11): a `null` or missing value is drawn as a gap (no bar, a break in the line) and listed as "—", not as 0. Semantic tones `good`, `warning`, `danger` and `neutral` beside the 1–8 palette on any series, slice or sparkline. BarChart `orientation="horizontal"` for ranked lists with long names, `colorOf` for a colour per bar, and `variant="waterfall"` with `totalKey` (rises in `good`, falls in `danger`, totals from zero). `integerTicks` keeps the gridlines on whole numbers. One formatter per series (`series[].valueFormat`) for a multi-currency chart. The product accent still stays out of charts.
  - **Show as table** (#25): `tableView` on BarChart, LineChart, DonutChart, Funnel and Heatmap: a visible "Show as table" disclosure with the same data (a native `<details>`, so it works in server components with no JS).
  - **UsageTile** and **UsageBar** (#16, #26, new): used of a limit, a bar that turns to the warning tone near the limit (`warnAt`, default 80%) and danger at it, with a text hint ("84% used", "Limit reached") and `role="meter"`; unlimited plans show "Unlimited". `usageLevel()` is exported. **StatCard**: `size="sm"`, a `note` slot, `tone="bad-when-high"`, `change` with `changeFormat` (percent or absolute), and `changeLabel`.
  - **StageCounter** (#23, new): a row of toggle cards with a count and a failed count each, that filters a list (`aria-pressed`, single or `multiple`).
  - **Small options** (#32): DonutChart `maxSlices` groups the rest into "Other", `legendValues` shows value and share, a slice's `href` links its legend row, `size` (folds in the useful parts of #673). Funnel several `series` and `show="conversion" | "drop-off" | "both"`. Heatmap missing cells and a `legend`. Gauge `tone` and `caption`. FilterBar `search={false}`. CheckList item `status: 'done' | 'pending'`.
  - **Native parity:** the charts, tiles and StageCounter have no `@nexub/react-native` twin; native dashboards keep `KpiTile` and `ProgressBar`.
  - **The platform can delete** these admin-ui stopgaps: `UsageMetric`, `Metric`, the hand-built stage filter rows, the charts' `?? 0` null workarounds, and the table fallbacks under charts.

### Patch Changes

- Updated dependencies [b27bea2]
  - @nexub/core@11.3.0
  - @nexub/icons@11.3.0

## 11.2.0

### Minor Changes

- aab07d0: 11.2 Pickers and prompts. Closes the platform's input gaps #8, #9, #10, #15, #17, #30, #31 and #33 (ROADMAP_11.x.md). Additive and opt-in; no default changes.

  - **CurrencySelect** and **CurrencyField** (#8, new): a searchable ISO 4217 list built from `Intl` (code, name and symbol), on ComboboxField, with `currencies`, `priority` and group headings. `currencyOptions(locale)` returns the same options. **MoneyInput** `currencySlot` puts a CurrencySelect (or anything) before the amount.
  - **AlertDialog.Prompt** and **`usePrompt()`** (#9, new): ask for a reason or a name in place of `window.prompt`: `label`, `required`, `minLength`, `maxLength`, `validate`, `multiline`, `tone`, and a busy state while `onSubmit` runs (a rejection shows its message and keeps the dialog open). `await prompt(options)` resolves to the trimmed answer or `null`.
  - **Autocomplete** (#10): visible `label`, `clearOnSelect` ("add" mode), `onClear` with a clear button, option `description` (a searched second line) and `disabled`. **MultiSelect**: `onSearch` (async, as on ComboboxField), option `description`, `disabled` and `avatar` (in the list and on the chip); picked values keep their label and avatar when they leave `options`.
  - **Date pickers** (#17): DateTimePicker `clearable`. DateRangePicker `endExclusive` (a half-open `to`, in and out) and `onComplete` (once both ends are set).
  - **ColorPicker** (#15, new): swatches (with optional names), a hex field, and `contrastAgainst` for a WCAG AA text hint. Popover, sheet on phones. `contrastRatio()` and `parseHex()` are exported.
  - **CommandList** (#30, new): the searchable, grouped, keyboard list from CommandPalette as an inline part for dialogs, sheets and pages: `items`, `onSelect`, async `onSearch` and `loading`, shortcuts and icons.
  - **OTPInput** (#31): `mode="backup"`, a 12-character recovery code in one field grouped in fours (the value has no dashes); `autoFocus`; an uncontrolled code posts with `name` and empties on form reset.
  - **EmojiPicker** and **IconPicker** (#33, new): search, categories, recent picks (kept in localStorage) and skin tone for emoji; IconPicker lists `@nexub/icons` by name, with optional categories. The emoji data and the icon set load only when a picker opens. `EmojiPickerPanel` and `IconPickerPanel` fit inside your own popover.
  - **Native parity:** OTPInput `mode="backup"` and MultiSelect option `disabled` and `avatar` (with search by description) are ported to `@nexub/react-native`. Native has no Autocomplete, DateRangePicker, ColorPicker, CommandList, Emoji or Icon picker, or AlertDialog prompt yet; DateTimeField has no clear button yet.
  - **The platform can delete** these admin-ui stopgaps: `CurrencyField` and `CURRENCY_OPTIONS`, `askText()` and the `window.prompt` calls, `SearchField`, and the free-text emoji fields in Mind spaces and docs.

### Patch Changes

- Updated dependencies [aab07d0]
  - @nexub/core@11.2.0
  - @nexub/icons@11.2.0

## 11.1.0

### Minor Changes

- 505d41a: 11.1 Fields stop fighting the user. Closes the platform's open P1 gaps (ROADMAP_11.x.md: #1 check, #2, #3, #4, #5, #6, #27). Additive and opt-in; no default changes.

  - **NumberInput** (#2): `nullable` lets the field be empty (`null`, not 0) and keeps a half-typed `2.` or `-` while focused. `min` and `max` apply on blur, steppers and arrow keys, never mid-typing (typing 30 with a minimum of 15 no longer snaps the 3 to 15). `step="any"`. A focused field keeps what was typed, so `precision` formats on blur. Existing callers that pass a number are unchanged.
  - **DatePicker** (#4): `granularity="month" | "year"` with `'YYYY-MM'` / `'YYYY'` values: a grid of months or years in the same popover and phone sheet, arrow keys and Page Up/Down, `minDate` and `maxDate`. Replaces `<input type="month">`.
  - **FileUpload** (#5): `FileUpload.Trigger` (an outlined button, an `iconOnly` paperclip, or your own Button with `asChild`) with no drop zone; controlled `files` / `defaultFiles`; `capture` for the phone camera; `transform(file)` before the size check (shrink a photo); `disabled`, `busy` and `progress`; `Dropzone size="sm"`.
  - **ComboboxField** and **ComboboxPicker** (#6, new): a searchable single choice on the field tokens, with label, description and inline error. Grouped options, `keywords` and a second line per option, a `noneOption`, async search (`onSearch`, `loading`, `selectedOption`), and a hidden input with `name`.
  - **SwitchField**, **CheckboxField**, **CheckboxGroupField** (#27, new): label, description and error; switch-before-label `layout="start"`; checkbox `aside` and `indeterminate`; a fieldset group with one error. **Text** `tone="danger" | "success" | "warning"`.
  - **Phone** (#3): `formatPhone(e164, { style: 'national' | 'international' })` for read-only display, and `parsePhone()` now also returns `dialCode`. Both, with `isValidPhone`, are exported from `@nexub/react` (and `formatPhone` from `@nexub/react-native`). The E.164 string stays the one stored form.
  - **Vivid** (#1): every vivid component rule stops at the nearest expression, so `data-expression="calm"` on a wrapper inside a vivid page opts that area back out (CheckboxCard and RadioCard included). Shadows inside the calm area keep vivid's faint accent tint.
  - **Native parity:** the native Checkbox already carries its label and description; native has no NumberInput, DatePicker, FileUpload or Combobox twin yet, so those props have no native port in 11.1.
  - **The platform can delete** these admin-ui stopgaps: NumberField's nullable path, FileField, ComboboxField, ComboboxPicker, PickField, SwitchField, CheckboxField, CheckboxGroupField, and `TextField type="month"` month pickers.

### Patch Changes

- Updated dependencies [505d41a]
  - @nexub/core@11.1.0
  - @nexub/icons@11.1.0

## 11.0.0

### Major Changes

- 40b2b2f: 11.0 Better defaults and one source for the product accent. The first major by RFC (`RFC_11.0.md`): two breaking changes, both announced in 10.x. Run `npx nexub-migrate --rules changes-in-11` (add `--write` to apply the import rewrites, `--check` in CI), then read "Migrating to 11.0" in the docs.

  - **Breaking:** the four hand-written product theme files are removed: `@nexub/themes/leap`, `/bookub`, `/payub` and `/founderub` (deprecated in 10.3). Import `@nexub/themes/products` instead: the generated map sets the same `[data-product]` accent for these four and for every other app. `@nexub/react/styles.css` now imports the map, so apps that only import that stylesheet change nothing. `data-product`, `ThemeProvider product` and the accent tokens are unchanged. The codemod rewrites the imports (JS and CSS).
  - **Breaking:** the default of `sheet` changes from `false` to `'auto'`: a bottom sheet below 48rem (768px), the usual popover above. On `Select.Content`, `MultiSelect`, `Autocomplete`, `DatePicker`, `DateRangePicker`, `DateTimePicker`, `DropdownMenu.Content`, `ContextMenu.Content`, `Menubar.Content`, `Popover.Content`, `SplitButton`, `SavedViews`, `Breadcrumb.Trail`, `AlertDialog.Content` and `CommandPalette` (@nexub/react), and `NotificationCenter`, `AppLauncher` and `AppHeader` (@nexub/patterns). Components built on them follow (the country list of `PhoneInput`, the filters of `DataTable` and `FilterBuilder`). Pass `sheet={false}` to keep a popover on small screens. `Dialog.Content` is unchanged (`sheet` stays off by default). The codemod reports every overlay without a `sheet` prop and rewrites none.
  - **Postponed to the major after 11:** removing sizes outside the shared scale and aligning the web and native variant names. Neither was deprecated in 10.x; they will be deprecated in an 11.x minor with a codemod first. No native API changes: `@nexub/react-native` stays alpha.
  - **Docs:** a generated playground on 126 component pages and a States section on 80, a searchable token explorer at /foundations/tokens, breadcrumbs, previous and next links, an "On this page" sheet on phones, search that remembers recent items, and a landing page that shows the 23 page templates. Native components stay alpha.

### Patch Changes

- Updated dependencies [40b2b2f]
  - @nexub/tokens@11.0.0
  - @nexub/icons@11.0.0
  - @nexub/core@11.0.0

## 10.9.0

### Minor Changes

- c71bb65: 10.9 Native, next level, and the 11.0 release candidate. 10.9.x is published under the npm tag `next`; `latest` stays on 10.8.x until 11.0.

  - **Native look**: `NexubNativeProvider expression="vivid"`, `product` accepts every product in the generated map, and the theme exposes the product accent. Category colours on `Badge` and `Avatar`, new `IconChip`, `StatCard`, `NumberTicker`, a gradient main action and tone-aware tonal buttons. `dynamicColor` follows the Android 12+ system accent (opt-in). `useBreakpoint` and `useResponsive` for tablets and landscape.
  - **Gestures on the UI thread**: BottomSheet, Toast, SwipeableRow and Slider read touches with react-native-gesture-handler worklets. **`react-native-gesture-handler` >= 3 is now a required peer**: wrap the app root in `GestureHandlerRootView`.
  - **New native twins** (#302): `Tabs`, `Table`, `Rating`, `Tooltip`, `StepIndicator` (alias of `StepProgress`), plus twins of `DescriptionList`, `ComparisonBar`, `PhoneInput`, `Countdown` and the `StatusSteps` pattern.
  - **QR codes** (#305): `QRCode` on web and native (always dark on light, value shown as text) and native `QRScanner` (optional `expo-camera` peer, with permission states, torch and a manual-entry fallback). The encoder is `encodeQR` in `@nexub/core`.
  - **Toward 11.0**: `npx nexub-migrate --rules changes-in-11` rewrites the four deprecated product theme imports and lists overlays that rely on the old `sheet` default. See "Migrating to 11.0" in the docs and RFC #662.
  - Device baselines for the pattern screens are also captured in dark, high contrast, RTL and (iOS) large text. The mobile demo gains a small connected app under `/demo`.

### Patch Changes

- Updated dependencies [c71bb65]
  - @nexub/core@10.9.0
  - @nexub/icons@10.9.0

## 10.8.0

### Minor Changes

- b46edf1: 10.8 Templates: twelve new page templates and the three controls they needed.

  - **Getting in**: `SignUpPage` (password strength said in words, optional phone, terms), `ForgotPasswordPage` (request and "check your email" with a resend cooldown), `VerifyCodePage` (OTP and 2FA with resend countdown, other methods, code lifetime), `OnboardingPage` (a generic step wizard with validation, skip and a completion view) and `KycPage` (personal details, document upload, review, status).
  - **Daily work**: `TablePage` (search, filters, tabs, bulk and row actions, pagination), `DetailPage` (view and edit modes with an unsaved-changes guard), `BookingPage` (date, time slot, confirm, with an optional hold timer), `InvoicePage` (invoice and receipt), `TeamPage` (members, roles, invites, seats), `NotificationsPage` (grouped by day, tabs, load more) and `SearchResultsPage` (highlighted matches, kinds, pagination).
  - **`PhoneInput`** (#303): country picker, formatting as you type, E.164 out, paste of full international numbers. Country calling codes and helpers (`parsePhone`, `formatNational`, `toE164`, `isValidPhone`) are in `@nexub/core`.
  - **`Countdown`** and `useCountdown` (#304): time left to a deadline that stays right after the tab was in the background, tone changes near the end, and announcements at sensible intervals only.
  - **`TimeSlotPicker`**: a radio group of time slots, optionally grouped into morning, afternoon and evening.

  Every template uses the 10.3 look, the 10.5 loading, empty and error states and the 10.6 phone behaviour, and responds to its container.

  **Fix**: a read-only `Select` no longer switches Radix from uncontrolled to controlled after mount, which logged a React warning on every render of a read-only Select (seen first on a read-only `PhoneInput`).

  **Performance**: a closed `PhoneInput` country picker renders only the selected country, not all ~240 (Radix Select renders items while closed). 1,000 mounts of six PhoneInputs: over 10 minutes before, 10 seconds after.

### Patch Changes

- Updated dependencies [b46edf1]
  - @nexub/core@10.8.0
  - @nexub/icons@10.8.0

## 10.7.0

### Minor Changes

- 9d9c9eb: 10.7 Charts, calendar and tables.

  - **Interactive charts** (opt-in; default charts stay server-rendered): `interactive` on BarChart, LineChart (and `area`), DonutChart, Heatmap, Funnel and Sparkline adds a crosshair that snaps to the nearest point, a tooltip that stays inside the plot, tap on touch, and keyboard navigation (arrows, Home, End, Escape) with the focused point announced. `onPointClick` reports the point. `legend="toggle"` on BarChart and LineChart turns the legend into show/hide buttons (`hiddenSeries`, `defaultHiddenSeries`, `onHiddenSeriesChange`).
  - **EventCalendar**: `day` view with an hour grid and a now line, and `agenda` view as a list grouped by day. `views` picks what the switcher offers (default unchanged); `now` makes it deterministic.
  - **Table**: `stickyHeader` with `maxHeight`, `density`, `striped` on `Table.Root`.
  - **DataTable**: a footer row from each column's `footer` (sums follow the filtered rows), and per-column filters (`meta.filter: 'text' | 'select' | 'number-range'`, `columnFilters`, `defaultColumnFilters`, `onColumnFiltersChange`, `manualFiltering`). The filter popover loads only when used.
  - **`Truncate`**: clips text to one or more lines and shows a tooltip only when the text is really cut.
  - **New (#306)**: `DescriptionList` (label and value rows on `<dl>`, inline or stacked, 1 to 3 columns, emphasis for totals), `ComparisonBar` (two values on one split bar with a text alternative) and the `StatusSteps` pattern (a read-only progress list with done, current, upcoming and problem steps).

### Patch Changes

- Updated dependencies [9d9c9eb]
  - @nexub/core@10.7.0
  - @nexub/icons@10.7.0

## 10.6.0

### Minor Changes

- 710752b: 10.6 Phone-first overlays: pickers and menus can open as a bottom sheet on a phone, and layouts follow their container.

  - **`sheet`** (`true` or `"auto"`, off by default until 11.0) on Select, MultiSelect, Autocomplete, DatePicker, DateRangePicker, DateTimePicker, DropdownMenu, ContextMenu, Menubar, Popover, SplitButton, SavedViews, the Breadcrumb overflow menu, AlertDialog and CommandPalette, and on NotificationCenter, AppLauncher and the AppHeader menus. `"auto"` is a bottom sheet below 768px and the usual popover above; it is done in CSS, so there is no flash after hydration.
  - **Poppers stay on screen**: every popper keeps 8px from the viewport edge and scrolls inside the space it has instead of running off it.
  - **AlertDialog** keeps a 1rem gutter on narrow screens and scrolls when it is taller than the screen. Dialog sheets use `dvh` and respect the bottom safe area.
  - **Sidebar** `collapseBelow="sm" | "md" | "lg"` collapses to the icon rail on its own, and collapsed items show a real tooltip. **AppShell** gains an opt-in mobile drawer: `AppShell.Sidebar drawerBelow` plus `AppShell.NavTrigger`.
  - **Container queries**: PageHeader, RadioCard groups, PageFrame, DashboardPage, TransactionDetailPage, SettingsSection, WelcomeBanner and FilterBar now respond to the width of their container, not the viewport.
  - NavigationMenu wraps at 320px. The reflow exception list is empty.

### Patch Changes

- @nexub/icons@10.6.0
- @nexub/core@10.6.0

## 10.5.1

### Patch Changes

- @nexub/icons@10.5.1
- @nexub/core@10.5.1

## 10.5.0

### Minor Changes

- 11c1fd9: 10.5 Every state: loading, empty and error look designed everywhere, and state changes move.

  - **One prop shape** (`loading`, `emptyState`, `errorState`; error wins, then loading, then empty) on BarChart, LineChart, DonutChart, Gauge, Heatmap, Funnel, Sparkline, KpiTile, ChartZoom, EventCalendar, TreeView, Kanban, `Table.Body`, and `errorState` on DataTable and DataTableVirtual. Patterns too: ActivityFeed, InfoList, NotificationCenter, SettingsPage, DashboardPage, ListDetail, TransactionDetailPage, ActivityPage; `loading` on StatCard and UserCard. Exported as `DataStateProps`.
  - **Behaviour change**: a chart, tree or board with no data now says "Nothing here yet" instead of drawing an empty plot. Pass `emptyState` to change it.
  - **`SkeletonPreset`**: card, tableRow, listRow, chart, form.
  - **`Illustration`**: seven spot drawings (noData, noResults, noAccess, serverError, offline, notFound, maintenance) coloured by the theme and the product accent. `EmptyStatePreset illustrated` uses them; the preset gains `notFound` and `maintenance`.
  - **`StatusPage`** pattern for 404, 500, maintenance, offline and no access, with three new templates.
  - **Motion**: a sliding indicator on ToggleGroup (single), NavigationRail and Pagination; Stepper progress, Chip and FilterChip colours, the Avatar status dot and TreeView expand now animate; Drawer exits at the same speed as Dialog. `ErrorState` takes `retryLabel`.
  - **Docs layout shift**: ResizablePanels, Combobox, FilterBuilder and Slider render their final layout on the server.
  - **React Native**: Accordion, Progress, Checkbox, Radio, PageIndicator, TextField and Dialog animate on the shared springs. `ScreenContainer keyboardAvoiding` (default on) keeps inputs above the keyboard on iOS and Android; BottomSheet does the same on Android. Sizes read the theme tokens (lint exceptions 109 → 10).

### Patch Changes

- Updated dependencies [11c1fd9]
  - @nexub/core@10.5.0
  - @nexub/icons@10.5.0

## 10.4.0

### Minor Changes

- 12a5ea5: 10.4 Consistent controls: one size scale, and invalid, read-only and disabled look the same everywhere.

  - **Sizes**: `size="sm" | "md" | "lg"` on `Select.Trigger`, `Combobox.Input`, `MultiSelect`, `Autocomplete`, `DatePicker`, `DateRangePicker`, `DateTimePicker`, `Tabs.List`, `Slider`, `Checkbox`, `RadioGroup`, `OTPInput` and `FilterChip`. `md` is what each rendered before.
  - **Invalid**: `invalid` on `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `RadioCard`, `CheckboxCard`, `FileUpload`, `DatePicker` and `DateTimePicker`, so `FormField` marks them like a text field.
  - **Read-only**: `readOnly` on every input. Text inputs get a quiet fill with readable text; selects, pickers, checkboxes, radios, switches, sliders and file upload stay focusable and cannot change. `NumberInput` steppers switch off.
  - **Disabled**: `Label` uses the disabled colour instead of 50% opacity.
  - **Density**: Pagination, OTPInput, FloatingInput, Chip, Badge, Table and calendar day cells step down under `data-density="compact"`.
  - **Component tokens** for Dialog, Popover, menus, Tooltip, Toast, Tabs, Table, Switch, Checkbox, Avatar, Alert and the active navigation item (unset by default).
  - **Type and px**: every component reads its type size from the type roles, and no arbitrary px is left. 12px text gains the label role's 0.01em tracking.
  - Scrollbars are styled in Firefox; numbers in NumberInput, time and date pickers, Slider, FilterChip and AvatarGroup are tabular.

### Patch Changes

- @nexub/icons@10.4.0
- @nexub/core@10.4.0

## 10.3.0

### Minor Changes

- 8f48bf4: 10.3 Lively app surfaces: Vivid reaches the app, and every product gets one accent.

  - **Vivid in apps** (`@nexub/themes/vivid`, nothing changes under `calm`): page titles are heavier, the active Sidebar item and NavigationRail pill are tinted with the accent and the Sidebar gains a marker that slides between items, stat cards lift on hover, bars fade toward the baseline, and Table, DataTable and list rows share one hover tint.
  - **Category colours**: eight generated colours (`--color-category-*`, one per chart series, 4.5:1 in light and dark) plus `accent`. New `category` prop on `Badge`, `Avatar` (`"auto"` picks a stable colour from the name) and `StatCard`.
  - **New**: `IconChip` (an icon on a tinted tile), `SuccessCheck` (a small success animation), `WelcomeBanner` (pattern).
  - **PageHeader** `wash`: a padded panel that carries a soft wash of the accent under Vivid.
  - **StatCard** `category`, `trend` and `trendLabel`: a coloured icon chip and a small trend line.
  - **DashboardPage** is the reference screen: new `banner` and `chart` slots, stats take `category` and `trend`. Changed: the first quick action is now the filled main action, and transaction avatars take a colour from the name.
  - **Button**: `variant="tonal"` with a `tone` is now a soft, coloured button (the role's container pair). Changed: it used to render the same solid fill as `filled`.
  - **Product accent**: `ThemeProvider` accepts every app key in the product map (was four). `AppHeader` and `Sidebar.Root` take `accent`, and `AppLauncher` apps take `accent`. Under `data-product` or `data-division` the new `--color-spot*` values carry the app's accent to the icon chip, the active navigation item, the header wash and the welcome banner. `@nexub/react` re-exports `PRODUCT_KEYS`, `DIVISIONS`, `CATEGORY_COLORS` and `accentAttrs`.
  - **Deprecated**: `@nexub/themes/leap`, `/bookub`, `/payub` and `/founderub`. Import `@nexub/themes/products` instead; the four files are removed in 11.0.

### Patch Changes

- Updated dependencies [8f48bf4]
  - @nexub/core@10.3.0
  - @nexub/icons@10.3.0

## 10.2.0

### Minor Changes

- 1f80251: Two fixes.

  - **Icon and label spacing.** `SegmentedControl.Item`, `Tabs.Trigger` and `TopNav.Item` now put a 6px gap (`gap-1.5`) between an icon and its label, so apps no longer need `className="gap-1.5"`. Button, Badge, Chip, Toggle and FilterChip already had a gap.
  - **Vivid no longer paints RadioCard and CheckboxCard with its gradient.** The gradient rule for checked selection controls now skips the cards (`data-selectable-card`). A selected card shows a primary edge and a 6% primary tint, with readable text in Vivid, Glass and the default theme, light and dark.

### Patch Changes

- @nexub/icons@10.2.0
- @nexub/core@10.2.0

## 10.1.0

### Minor Changes

- 4e7fbf9: Division mega-menu and division/app themes, for the nexub.com rebuild. Nothing is removed and apps that set neither `data-division` nor a new `data-product` key look the same.

  - **MarketingNav**: an item with `columns` opens a grouped mega-menu as wide as the container: up to 5 columns (3 + 2 below `xl`), each a labelled list whose title can link to the division page and take a division tint (`accent`), with an optional `footer` strip and `feature` card. In the mobile sheet each column is an accordion section. Links take a `badge` ("Coming soon") that is part of the link's name, on flat `items` menus too. Menu links now show the focus ring. New types `MarketingNavColumn` and `MarketingNavGroup`.
  - **Fix**: with `@nexub/themes/glass` loaded, the header's soft scroll edge was a mask that also hid the open mega-menu. MarketingNav no longer sets it.
  - **Tokens**: accent scales for the five divisions (`--color-accent-os-50` … `-950`, `-fill`, `-fill-hover`; also commerce, fintech, intelligence, autonomous) in CSS, Tailwind, JSON and JS; `native.color.divisions` and Figma `division` variables; the division → apps map at `@nexub/tokens/json/divisions`.
  - **Themes**: `@nexub/themes/divisions` (and `@nexub/themes/divisions/os` etc.) for `data-division`; `@nexub/themes/products` for every app under `data-product` (people, contracts, forms, commerce, money, capital, mind, go, command-hub, runner, plus the aliases book-hub, payhub, founder-hub). Generated from the token map; the per-product files stay.
  - **Components**: Card `accent` accepts `ProductKey | DivisionKey` (exported from `@nexub/react/Card` and `@nexub/core`). `division` on Hero, SectionHeader, ProductGrid, ProductCard and CTABand sets `data-division`; in marketing mode the eyebrow and the CTA band take the division's colour.
  - **Server components**: `@nexub/react/Marquee` is a new server-safe entry. LogoStrip and MarketingFooter use it, so they no longer bring the client-side Motion components onto a server-rendered page.

### Patch Changes

- Updated dependencies [4e7fbf9]
  - @nexub/core@10.1.0
  - @nexub/icons@10.1.0

## 10.0.0

### Minor Changes

- 7e3de06: 10.0.0: 9.9 declared stable and published to `latest`. No component, prop, token or default changed, and nothing was removed. From 10.0 versions follow semver: minors are additive, and a breaking change needs a new major by RFC.

### Patch Changes

- @nexub/icons@10.0.0
- @nexub/core@10.0.0

## 9.9.1

### Patch Changes

- @nexub/icons@9.9.1
- @nexub/core@9.9.1

## 9.9.0

### Minor Changes

- ce7a441: **10.0 release candidate.** 9.9 adds no API: it is 9.8 under a feature and API freeze, published to the `next` dist-tag (`npm install @nexub/react@next`) while `latest` stays on 9.8. 10.0 ships when every exit criterion is met; the docs page "10.0 release status" lists them. 10.0 removes nothing (9.x deprecated no API), and from 10.0 the version follows semver: after 10.9 comes 10.10, and a major needs an RFC and a migration guide.

### Patch Changes

- @nexub/icons@9.9.0
- @nexub/core@9.9.0

## 9.8.0

### Minor Changes

- f9ffd81: 9.8 Security review and response. An internal review of the packages, the docs site, its feedback endpoint, the MCP server and the release pipeline against OWASP ASVS Level 2 found nothing critical or high; all findings are fixed (`SECURITY_REVIEW.md`).

  - `@nexub/mcp`: text passed to the `build_screen` and `review_screen` prompts is fenced so it can't close its code block and read as instructions. `@modelcontextprotocol/sdk` 1.32.2.
  - Docs feedback endpoint: timeouts on outbound calls, Turnstile tokens checked against the host, stricter body and `Content-Length` handling, `no-store` and `nosniff` on API answers, and a missing webhook is now an error instead of a silent success.
  - No high or critical advisory in any dependency, dev tools included, enforced on every pull request.
  - New `INCIDENT_RUNBOOK.md`; `SECURITY.md` states the response times, that fixes ship on the latest version only as a patch, and how advisories and CVEs are issued. Private vulnerability reporting is on.

  No component API changes.

### Patch Changes

- @nexub/icons@9.8.0
- @nexub/core@9.8.0

## 9.7.0

### Minor Changes

- eb21120: 9.7 Security: the supply chain. Releases are now built, packed and attested in an isolated reusable workflow (SLSA Build Level 3 provenance), and the publish job uploads those exact tarballs instead of packing again; the tarballs, their checksums and the signed provenance bundle are attached to each GitHub release, and each release gets a Sigstore-signed tag `v<version>`. Builds are reproducible: two builds of one commit give byte-identical tarballs, checked on every PR (this found and fixed an unstable import order in `@nexub/patterns`' bundle and a key-order shuffle in packed `package.json` files). New dependency policy, checked in CI: every runtime dependency is listed with its reason, new releases wait 7 days before pnpm resolves them, and the lockfile may only hold registry packages with a sha512 integrity. Blocking gates: no open CodeQL alert of high or critical severity (the four that were open are fixed, including a slow regular expression in `FilterBar`'s default search label), and an OpenSSF Scorecard minimum that only goes up. `SECURITY.md` documents how to verify a release.

### Patch Changes

- @nexub/icons@9.7.0
- @nexub/core@9.7.0

## 9.6.0

### Minor Changes

- 800c1e7: 9.6 Security: the library. An XSS corpus (15 hostile URLs, 10 markup and template payloads) now runs against every prop in `@nexub/react`, `@nexub/patterns` and `@nexub/marketing` that renders a URL, a file name or user, CMS or model text, with menus opened first; nothing in it produces an element, an event handler or a script-capable link or source. The docs Security page has the threat model per component. The docs site now enforces Trusted Types and its script policy is a per-request nonce with `'strict-dynamic'` and no fallback; a test loads every page under the production policy and fails on any violation, which is also the proof that the library needs no inline script and makes no Trusted Types violation. Strict CSP documents the small `default` policy an app needs (React writes Radix's `<style>` text through `innerHTML`). `@nexub/mcp`: every tool and prompt argument has a maximum length, and `platform` is `web` or `mobile` only. Docs feedback endpoint: the Turnstile token and context blob are capped, and a failed webhook is logged by status only.
- 341f1e4: `TopNav`: the inner row now has the header's full height, so it no longer grows (and re-centres the logo) when a browser paints while later, taller children are still being parsed. No visual change. The docs previews are hidden until fully parsed for the same reason; this was the cause of the occasional layout shift on a random docs page.

### Patch Changes

- @nexub/icons@9.6.0
- @nexub/core@9.6.0

## 9.5.0

### Minor Changes

- d58390d: 9.5 Resilience. Property-based tests (fast-check, dev-only) now cover everything that parses what a person or a model hands it: `parseMoney` in eight locales, `safeHref` and `safeSrc` against schemes hidden with tabs, newlines, control characters and mixed case, seed colours, CSV export, and typed entry in `NumberInput`, `OTPInput`, `MoneyInput` and `DatePicker`. Two bugs they found are fixed: `parseMoney` could not read a locale's own digits, so editing an `ar-EG` `MoneyInput` (web or React Native) cleared its amount, and `NumberInput` could report `Infinity`. A leak test mounts and unmounts every story 1,000 times and fails on a listener, timer, DOM node or heap that grows; a soak test keeps one docs session (and, nightly, one iOS app session) busy for 30 minutes and fails on an error, a reload or memory that keeps growing. Error boundaries: the page templates (`PageFrame` and every page built on it) and React Native's `ScreenContainer` now catch a render error in their content, keep the header up and show "Something went wrong" with Retry; `onError` reports it and `errorFallback` replaces the default.

### Patch Changes

- @nexub/icons@9.5.0
- @nexub/core@9.5.0

## 9.4.0

### Minor Changes

- 06f6eb2: 9.4 Every environment. Every story now has a forced-colors and a right-to-left baseline, and is checked for reflow at 200% and 400% zoom (WCAG 1.4.10), for anything still moving under reduced motion, and for any `backdrop-filter` left under reduced transparency. Fixes they found. Forced colors: on, selected and filled states are redrawn with system colours (a switch looked the same on and off, a radio lost its dot, a slider its track, a pressed toggle and a highlighted menu item their fill), and buttons, floating panels and separators keep an edge. Motion: a centred `Dialog` (and `CommandPalette`) flew in from the corner by half its own size, in normal and reduced motion alike; the entrance and exit now add to the element's own `translate` (`animation-composition: add`), so it grows and rises in place and does not move under reduced motion. Zoom: `Pagination` wraps, and a chart's hover tooltip stays inside the plot instead of widening the page. React Native: the OS Bold Text setting (iOS) now steps the Nexub font files up a weight, live; every exported component is checked for text that scales with the OS font size and for reading order, and the light/dark switch is checked while mounted. The docs Accessibility page lists the results per environment.

### Patch Changes

- @nexub/icons@9.4.0
- @nexub/core@9.4.0

## 9.3.0

### Minor Changes

- 323bc7d: 9.3 Interaction glitches. A browser interaction suite now runs on every overlay (Dialog, AlertDialog, Drawer, Popover, DropdownMenu, Menubar, Select, DatePicker, DateTimePicker) in Chromium, WebKit and Firefox: keyboard, pointer and touch open it, focus goes in and comes back, rapid and double activation settle in one state, and a modal's scroll lock does not move the page. A state matrix pushes every story through long content (200 characters, emoji, Arabic), empty, disabled, loading and invalid. Fixes they found: `Drawer` now moves focus to its panel on open (it stayed on the trigger behind the modal; `autoFocus` still focuses the first control); Enter, Escape and Backspace that belong to an IME composition no longer save `InlineEdit`, commit a typed `DatePicker` date, remove a `MultiSelect` chip or pop a `CommandPalette` page; a long text label on `Button` and `Badge` ends in an ellipsis inside its container instead of running past it. Note: a string label on `Button` and `Badge` is now wrapped in a `<span>`, so `getByText(label)` returns that span, not the button or badge; use `getByRole` or `.closest()` for the element itself.

### Patch Changes

- @nexub/icons@9.3.0
- @nexub/core@9.3.0

## 9.2.0

### Minor Changes

- f012350: 9.2 Render glitches. Every story now renders under `StrictMode` and hydrates its `renderToString` HTML with no console error or mismatch (`render-glitches.test.tsx`). A no-flash test blocks every script bundle and checks that `ThemeScript` alone puts the stored theme, contrast and brand on `<html>` and paints them. Docs: CLS 0 is a gate on every page, with a Lighthouse budget of 0.001 (0.000 as Lighthouse reports it). Live previews are resolved on the server before render (no 120px skeleton or streamed-Suspense swap; examples are client modules), the latin webfonts are preloaded (the swap rewrapped headings), and the motion gallery animates by transform. Five previews whose components measure themselves on mount keep a shrink-only cap. Avatar, MediaCard and skeleton-to-content swaps are checked for layout shift with images arriving late.

### Patch Changes

- @nexub/icons@9.2.0
- @nexub/core@9.2.0

## 9.1.0

### Minor Changes

- eb8ddc7: 9.1 Every browser. Playwright now runs every story, the interaction states and the docs suites in WebKit (the Safari stand-in) and Firefox as well as Chromium, with baselines per engine. The supported browsers are written down (last 2 Chrome, Edge, Firefox and Safari; iOS Safari 17.5+) as the `browserslist` in `@nexub/themes`, and CI compiles the theme CSS for that list and fails if any rule would need a prefix or fallback the source lacks. Fixes from that check: `-webkit-text-size-adjust` (iOS no longer inflates text in landscape), `-webkit-user-select` for dragging and the drawer, and the unprefixed `mask` beside `-webkit-mask` on the gradient rings.

### Patch Changes

- @nexub/icons@9.1.0
- @nexub/core@9.1.0

## 9.0.0

### Minor Changes

- b4fccc5: 9.0: the clean-up major. It removes what 8.x deprecated and adds nothing. See "Migrating to 9.0"; `npx nexub-migrate src --rules changes-in-9,button-aliases --write` does most of it.

  - **Classic style removed.** Signature is the only style. `data-style="classic"` does nothing now, and the roles CSS no longer ships the classic or `[data-style]` subtree blocks. React Native: the `style` prop on `NexubNativeProvider` and the `DesignStyle` type are gone.
  - **Button legacy variants removed:** `primary`, `secondary`, `outline` and `ghost` (use `filled`, `tonal`, `outlined`, `text`), along with the `ButtonLegacyVariant` type and the vivid `[data-variant='primary']` selector.
  - **8.5 parity aliases removed:** `onChange` on `DatePicker`, `DateTimePicker` and `NumberInput` (use `onValueChange`). React Native: `dismissable` on `Dialog` and `BottomSheet` (use `dismissible`), `minimumDate`/`maximumDate` on `DateTimeField` (use `minDate`/`maxDate`), and `direction` on `ButtonGroup` (use `orientation`).
  - **`hidePassword` message removed** (deprecated in 7.2).
  - `nexub-migrate changes-in-9` now also reports `style="signature"` on `NexubNativeProvider`, since the whole prop is gone.
  - The raw-px, RN numeric-style, coverage and parity gates keep blocking any new entry. Their existing allowlists can still only shrink, and 9.x clears them.

### Patch Changes

- @nexub/icons@9.0.0
- @nexub/core@9.0.0

## 8.9.0

### Minor Changes

- a8eeb7d: 8.9: the 9.0 release candidate. API freeze: no new components, props or variants until 9.0.

  - Docs: Migrating to 9.0 lists everything 9.0 removes, each with its replacement: the `classic` style, Button's legacy variants (`primary`, `secondary`, `outline`, `ghost`), `onChange` on DatePicker, DateTimePicker and NumberInput, the React Native `dismissable`, `minimumDate`/`maximumDate` and ButtonGroup `direction` names, and the `hidePassword` message.
  - `nexub-migrate`: a `changes-in-9` rule (on by default) rewrites the 8.5 renames and reports the classic style and `hidePassword`. Together with `button-aliases` it covers every item on the list.
  - Fix (React Native): PasswordInput's reveal toggle keeps one name, "Show password", and reports its state as selected, like the web toggle since 7.2. It no longer switches to the deprecated `hidePassword` label.

### Patch Changes

- @nexub/icons@8.9.0
- @nexub/core@8.9.0

## 8.8.0

### Minor Changes

- fe043f6: 8.8: docs accuracy. No new components, props or variants.

  - Docs: 21 shipped components that had no page now have one: AppShell, AspectRatio, Container, Section, PageHeader, TopNav, Sidebar, NavigationMenu, Menubar, CommandPalette, DropdownMenu, ContextMenu, CountryBadge, Flag, FormError, FileUpload, Toolbar, CheckList, KeyboardShortcut, Logo and VisuallyHidden.
  - Docs: a link check over the built site runs in CI (every same-site link and `#anchor` resolves); it found and fixed 9 broken links.
  - Docs: an accessibility suite for the site itself: axe (WCAG 2.2 AA, contrast included) on each kind of page in light and dark, plus keyboard checks for the skip link, "On this page" and search. Fixed what it found: the header Search button and home link now have names that match their visible text.
  - Fix: Alert no longer dims its body text to 90% opacity, which pushed links inside an Alert below AA contrast.

### Patch Changes

- @nexub/icons@8.8.0
- @nexub/core@8.8.0

## 8.7.0

### Minor Changes

- 3cbc6ad: 8.7: budgets and performance. No API change.

  - Bundle budgets only go down. `pnpm check:size --update` now lowers each budget to its current size (rounded up to 100 B) and never raises one, and every budget was ratcheted down in this release. A raise is a hand edit that the PR has to explain under a `## Budget raises` heading; CI fails one that isn't explained.
  - Smaller without raising limits: the bundled vaul (Drawer) is shipped minified (Drawer 15.4 → 11.1 kB gzip), and Combobox draws its loading ring inline instead of importing Spinner (3.4 → 2.7 kB). The whole `@nexub/react` graph is 187 kB, down from 193 kB.
  - The interaction budgets from 7.7 (INP-like ≤ 200 ms and no long task over 100 ms for DataTable, Combobox and Kanban) stay blocking in the visual job.

### Patch Changes

- @nexub/icons@8.7.0
- @nexub/core@8.7.0

## 8.6.0

### Minor Changes

- 3f034f8: 8.6: token discipline. No new components, props or variants, and no visual change at the default 16px root. With a larger root font size, Textarea min heights and the toast and table touch targets now scale with it, like the rest of the tokens.

  - Web: a `raw-px` design-lint rule for @nexub/react and @nexub/patterns. Arbitrary px values (`min-h-[44px]`) fail CI; hairlines (`1px`) and px fallbacks inside `var(--token, 64px)` are fine. 15 were moved onto tokens of the same size (`min-h-11`, `min-h-14`, `outline-3`, `w-0-5`, `rounded-shape-min`, …). The 37 with no token yet (18px controls, 10px badge text, concentric inner radii, 400px panels) are on a shrink-only list.
  - React Native: the same lint for raw numeric styles. 38 spacing values now read `tokens.spacing[…]`; the rest are on a shrink-only list.

### Patch Changes

- @nexub/icons@8.6.0
- @nexub/core@8.6.0

## 8.5.0

### Minor Changes

- 7fa6484: 8.5: web ↔ native parity. No new components or variants.

  - Docs: a generated prop parity matrix on the React Native page lists, for every web component with a native twin, the props that share a name and the ones that exist on one platform only. CI fails when it is stale, so a prop added to one platform shows up in review.
  - Same idea, same name. Where the platforms named one thing differently for no reason, the matching name is added and the old one is deprecated (it still works and is removed in 9.0):
    - Web: `onValueChange` on DatePicker, DateTimePicker and NumberInput (`onChange` deprecated), like every other Nexub input and React Native.
    - React Native: `dismissible` on Dialog and BottomSheet (`dismissable` deprecated), `minDate`/`maxDate` on DateTimeField (`minimumDate`/`maximumDate` deprecated), and `orientation="horizontal" | "vertical"` on ButtonGroup (`direction="row" | "stack"` deprecated).
  - Docs: native prop tables now show `@default` values from JSDoc and mark deprecated props.

### Patch Changes

- @nexub/icons@8.5.0
- @nexub/core@8.5.0

## 8.4.0

### Minor Changes

- de2a0b1: 8.4: API truth. No new components, props or variants.

  - Deprecated: Button's legacy variant aliases `primary`, `secondary`, `outline` and `ghost` (same styles as `filled`, `tonal`, `outlined` and `text`). They still work and are removed in 9.0. The default variant is now spelled `filled` (same look). `npx nexub-migrate --rules button-aliases --write` renames them; the new `ButtonLegacyVariant` type marks them `@deprecated`.
  - Docs: web prop tables (react, patterns, marketing) are generated from the TypeScript types, the same way the React Native tables are, and CI fails when they drift. This corrected 50+ wrong rows: props that don't exist (Box `padding`, Chip `variant`, TextGradient `from`/`to`/`direction`, …), renamed ones (Drawer `side` → `direction`, PlanCard `ctaLabel`/`onCta` → `cta`/`onSelect`, UserCard `avatar` → `avatarSrc`), wrong defaults, and 200+ props that weren't documented.
  - Docs: every TSX/TS code sample typechecks against the packages in CI.
  - Fixes from removing every `react-hooks/exhaustive-deps` suppression (each with a regression test): the CommandPalette no longer calls a controlled input's `onValueChange('')` on mount, and its page breadcrumb follows a title change; a re-render no longer restarts `ListTransition`'s exit fallback; DataTable row reordering reads the latest rows on every move; unmounting a Sortable mid-drag removes its key listener. React Native: BottomSheet's drag-dismiss and ActionSheet's pick call the current `onOpenChange` (not one from an earlier render); a controlled MoneyInput no longer overwrites typing when the amount is unchanged; Slider, SwipeableRow and toasts keep one gesture responder across re-renders.

### Patch Changes

- @nexub/icons@8.4.0
- @nexub/core@8.4.0

## 8.3.0

### Minor Changes

- 9c0f400: 8.3: visual completeness and flake debt. No new API.

  - Stories and visual/a11y baselines for the 11 components that had none: ActionBar, AgentKit (with ApprovalCard), DataTableVirtual, Fieldset, FloatingInput, MoneyInput, NavigationRail, ResizablePanels, ScrollProgress, SharedElement, SplitButton.
  - Fix: a `Table`/`DataTable` that only scrolls vertically (`maxHeight`) is now a focusable, named scroll region, like a horizontally overflowing one (WCAG 2.1.1).
  - CI: recurring flakes fixed at the cause (cached Maestro download with backoff, warm iOS first launch, the iOS open-link prompt, Android post-boot settle, the RN Select first-sheet cost, the motion page's full-page reflow). Playwright retries once in CI only; a quarantine list that may only shrink; a flake report on every visual run.

### Patch Changes

- @nexub/icons@8.3.0
- @nexub/core@8.3.0

## 8.2.0

### Minor Changes

- 6658b36: 8.2: test floor. No new API.

  - A smoke test renders every exported web (157) and React Native (93) component with no console errors and checks accessible names. A new export without a test fails CI.
  - Behaviour tests for every component that had none: the 8 web gaps (ActionBar, Amount, DateTimePicker, Fieldset, FloatingInput, Kanban, ResizablePanels, ScrollProgress) and 41 React Native components, overlays and inputs first.
  - Coverage is reported and gated in `@nexub/react`, `@nexub/patterns`, `@nexub/marketing` and `@nexub/react-native`, with thresholds at today's numbers. They only go up.
  - Fix: the outside-PR auto-close (8.1) closed maintainers' own PRs when their org membership is private. It now closes only PRs from forks.
  - Fix (React Native): a disabled `Slider` now reports `disabled` to screen readers, and VoiceOver/TalkBack increment/decrement no longer change it.

### Patch Changes

- @nexub/icons@8.2.0
- @nexub/core@8.2.0

## 8.1.0

### Minor Changes

- c9df2b9: 8.1: docs foundation. No library API changes.

  - The docs fail CI on ad-hoc font sizes (`text-[2rem]`) and raw `<pre>`, and a browser check holds one size per heading level and 13px code on six pages in both themes.
  - Component pages say "Added v… · updated v…" instead of an unlabelled version range, and on-load section reveals no longer fade in from blank.
  - Feedback goes through issue forms (bug or glitch, feature, docs, accessibility) and GitHub Discussions. Pull requests from outside the maintainer team are closed automatically with a pointer to the forms; see CONTRIBUTING.md. Glitches are triaged within 14 days.

### Patch Changes

- @nexub/icons@8.1.0
- @nexub/core@8.1.0

## 8.0.0

### Minor Changes

- 70e0436: 8.0: new defaults. No new features. Every change below shipped as an opt-in in 7.x, and `npx nexub-migrate --rules changes-in-8` reports where your code is affected. See "Migrating to 8.0" in the docs.

  - **Signature is the default look.** Set `data-style="classic"` on `<html>` or any wrapper to keep the 7.x Material-derived look until 9.0; `data-style="signature"` inside a classic wrapper switches back. React Native: `NexubNativeProvider` defaults to `style="signature"` (`style="classic"` keeps 7.x).
  - **`scrollLock` defaults to `"class"`** on `Dialog.Root`, `AlertDialog.Root`, `Drawer.Root` / `Sheet.Root` and `CommandPalette`: no injected `<style>`, so it works under a strict CSP. It needs `@nexub/themes/base` (the `html.nexub-scroll-lock` rule). `scrollLock="style"` keeps Radix's lock.
  - **`safeHref` is strict by default,** and so is every Nexub link that uses it: only relative URLs, `#…`, http(s), `mailto:`, `tel:` and `sms:` render. `safeHref(url, { strict: false })` allows custom schemes again (script-capable schemes stay blocked).
  - **Removed: the legacy motion tokens** `--duration-{instant,fast,normal,slow,slower}` and `--ease-{linear,in,out,in-out,out-expo,spring}` (deprecated in 7.3). Use the spring tokens, e.g. `var(--motion-spring-effects-default-duration)` and `var(--motion-spring-effects-default-easing)`.
  - **Removed: the `easing` prop** on `Fade`, `Scale`, `Slide` and `Collapse` (deprecated in 7.3). `duration` rides the spring tokens.

### Patch Changes

- @nexub/icons@8.0.0
- @nexub/core@8.0.0

## 7.9.0

### Minor Changes

- f36913e: 7.9: the Signature look (opt-in) and the 8.0 release candidate.

  - **New** `data-style="signature"` on `<html>` (or any subtree): the same contrast-guaranteed role engine with Nexub's own face. Neutral grey surfaces with a faint warm outline instead of lavender tints, 10px controls and fields with 16px cards, a primary seeded from the Nexub brand indigo, neutral-tinted tonal containers instead of pastels, tighter display tracking, tabular numerals in tables, and crisper hairline elevation. Chips, toggles, segmented controls and pill tabs stay full pills (`--shape-pill`). Every role pair is tested for WCAG AA in both styles.
  - Under Signature, `Switch` is a full-thumb switch; radio dots and checkbox ticks animate in on the springs.
  - React Native: `<NexubNativeProvider style="signature">`.
  - 8.0 RC: every 7.x deprecation is frozen with its removal version; `nexub-migrate --rules changes-in-8` reports what 8.0 changes in your code; **new** docs page "Migrating to 8.0". In 8.0 Signature becomes the default (`data-style="classic"` keeps today's look), `scrollLock="class"` and strict `safeHref` become the defaults, and the legacy motion tokens and `easing` prop are removed.

### Patch Changes

- @nexub/icons@7.9.0
- @nexub/core@7.9.0

## 7.8.0

### Patch Changes

- @nexub/icons@7.8.0
- @nexub/core@7.8.0

## 7.7.0

### Minor Changes

- fc7b955: 7.7: reorder and data at scale.

  - `Sortable` and `Kanban` drag with Pointer Events (mouse, pen and touch) instead of native drag-and-drop: a drop line, items settle on the spatial spring, edge auto-scroll, and Escape or a cancelled pointer puts the item back. Alt+Arrow keyboard moves are unchanged. `DataTable` row reorder now drags from the grip only.
  - `DataTable` rows are memoised, so selecting a row or re-rendering with equal data no longer redraws every row. Cell renderers should depend only on their row and `columns`; if a renderer reads other state, include it in the `columns` memo.
  - `DataTable`: controlled and server-side sort and pagination: `sort` / `onSortChange` / `manualSort`, `page` / `pageSize` / `onPageChange` / `manualPagination` / `rowCount`.
  - The DataTable "View" menu loads only when `viewOptions` is used.
  - `FilterBuilder` renders its rule tree from a deferred value and keeps every keystroke; `FilterBar` documents the `useDeferredValue` recipe for big lists.
  - New perf tripwire (`pnpm --filter @nexub/react test:perf`, also part of the visual CI job): filtering 1,000 DataTable rows, typing in a 1,000-option Combobox and moving a Kanban card must stay under 200 ms per interaction with no long task over 100 ms.

### Patch Changes

- @nexub/icons@7.7.0
- @nexub/core@7.7.0

## 7.6.0

### Minor Changes

- 90b8f7d: 7.6: rich surfaces and navigation.

  - `Dialog.Content`: `showClose` (+ `closeLabel`), `sheet` (`true` or `'auto'`: a bottom sheet below `md`); **new** `Dialog.Body` scrolls while Header and Footer stay put, with hairlines that appear as you scroll (CSS scroll timeline; always shown where unsupported); a nested Dialog steps its parent back.
  - `Tabs.List`: overflowing lists fade at the scrollable edges and keep the active tab in view (without scrolling the page); `variant="pill"`.
  - `Tooltip`: `label` accepts any node, plus `description`, `shortcut` (a Kbd) and `arrow`. A Tooltip now works without an app-level `TooltipProvider`.
  - `IconButton`: `loading` and `tooltip` (`true` shows the `label`). The tooltip code loads only when used.
  - `Badge`: `dot`, `count` + `max` ("99+", full number for screen readers) with a tick when the count changes.
  - `CommandPalette`: pages (`CommandPalette.Page`, `Item page`, Backspace goes back), `loading`, and opt-in recents (`recentKey`).
  - `EmptyState.Root`: `size` (`sm` / `md` / `lg`) and opt-in `animate`.
  - New message: `recent`.

### Patch Changes

- Updated dependencies [90b8f7d]
  - @nexub/core@7.6.0
  - @nexub/icons@7.6.0

## 7.5.0

### Minor Changes

- c5738fa: 7.5: rich inputs.

  - `Input`: `clearable`, `showCount` (with `maxLength`; announced only near the limit) and `loading`.
  - `Select`: `Root clearable`, `Item description` (the option's accessible description), and `Content searchable` (a filter field at the top; typeahead is unchanged when it's off).
  - `Switch`: `loading` (spinner in the thumb, can't toggle) and `checkedIcon` / `uncheckedIcon`.
  - `Combobox.List loading`; the list height animates as results change (also Autocomplete and MultiSelect).
  - `DatePicker`: `typeable` (type a date in the locale's short format; invalid text is marked, the value is kept), `presets`, `disabledDates`, and a month crossfade.
  - `Slider`: `marks` (ticks and labels, RTL-aware), `showValue` (`true` or `'hover'`) and `formatValue` (also sets `aria-valuetext`).
  - `FileUpload`: image previews, paste to upload (through the same `accept` / `maxSize` / `validate` checks), and items that grow in and collapse out. A removed file now leaves after its exit animation, so tests that assert right after clicking Remove need `waitFor`.
  - New messages: `clear`, `characterCount`.

### Patch Changes

- Updated dependencies [c5738fa]
  - @nexub/core@7.5.0
  - @nexub/icons@7.5.0

## 7.4.0

### Minor Changes

- ad149cc: 7.4: feedback and loading.

  - `Button`: the loading spinner waits 150ms before showing and then stays at least 400ms (no flicker); `successLabel` no longer changes the button's width; `type="submit"` inside a pending React 19 `<form action>` shows loading on its own (`useFormStatus`).
  - **New** `useAsyncAction(fn)` → `{ run, pending, error, reset }`: latest call wins, errors are captured, nothing updates after unmount.
  - `toast.promise(promise, { loading, success, error })` and `toast.update(id, partial)`; a `loading` tone; tone icons (`icon={false}` hides them); `showProgress` countdown bar that pauses with the timer; a quick flick dismisses even under the distance threshold.
  - `Skeleton animation="shimmer"` and **new** `SkeletonText` (`lines`), one line-height per line so the swap to real text doesn't shift.
  - `DataTable`: `loading` (skeleton rows, `aria-busy`) and `emptyState`.
  - `Avatar`: images fade in once loaded (server-rendered and cached images show at once); `status` (`online` / `away` / `busy` / `offline`) with the label in the accessible name.
  - `Progress`: `variant="circular"` and `segments` for step-style progress.

### Patch Changes

- Updated dependencies [ad149cc]
  - @nexub/core@7.4.0
  - @nexub/icons@7.4.0

## 7.3.0

### Minor Changes

- fe8c22b: 7.3: Motion 2, one motion source.

  - `@nexub/tokens/tailwind.css` sets `--default-transition-duration` / `--default-transition-timing-function` to the effects spring, so a bare `transition` / `transition-colors` uses the spring tokens instead of Tailwind's 150ms ease. The last raw `duration-*` / `ease-*` classes are gone, and a `raw-motion` design-lint rule keeps them out.
  - The legacy `--duration-*` / `--ease-*` tokens (`tokens/motion.json`) and the Motion `easing` prop are deprecated, removed in 8.0.
  - `Collapse` animates grid rows (`0fr` → `1fr`) instead of measuring `scrollHeight` in JS; content that grows while open just grows. Same props.
  - `NavigationMenu`'s viewport resizes between items on the spatial spring instead of snapping.
  - `Tabs`: `orientation="vertical"` is styled (indicator on the inline-end edge), and the incoming panel crossfades (`@starting-style`).
  - `startViewTransition` flushes React state inside the transition (`flushSync`), so the snapshot is never stale, and returns a promise that resolves when the transition finishes.
  - Thick glass overlays fade in without scaling.

### Patch Changes

- @nexub/icons@7.3.0
- @nexub/core@7.3.0

## 7.2.0

### Minor Changes

- 1bfe041: 7.2: secure by default.

  - **New** `safeHref` and `safeSrc` (also `@nexub/react/safeHref`). Every consumer-supplied link and image URL now goes through them: `Breadcrumb`, `MediaCard`, `CardLink`, `Avatar`, and the navs/links in `AppHeader`, `NotificationItem`, `NotificationCenter`, `SettingsPage`, `SettingsLayout`, `PlanCard`, `AppLauncher`, `MarketingNav`, `MarketingFooter`. `javascript:`, `vbscript:`, `data:` and `file:` links are dropped; images allow relative, http(s), `blob:` and `data:image/*`. `safeHref(url, { strict: true })` allows only web, mailto, tel and sms; it becomes the default in 8.0.
  - **New** `NexubProvider` `nonce`: hands your CSP nonce to the `<style>` tags Radix overlays inject, so every overlay works under `style-src-elem 'nonce-…'`.
  - **New** `scrollLock="class"` on `Dialog.Root` and `AlertDialog.Root` (already on Sheet/Drawer and CommandPalette): no `<style>` at all. It becomes the default in 8.0.
  - **New** `FileUpload.Root` `validate(file)`: return a message to reject a file (reason `'custom'`).
  - `PasswordInput`: the reveal button keeps one name ("Show password") and reports its state with `aria-pressed` and `aria-controls`. The `hidePassword` message is deprecated (removed in 9.0).
  - `ThemeScript`: a stored product brand is applied only when it's a known product.

### Patch Changes

- Updated dependencies [1bfe041]
  - @nexub/core@7.2.0
  - @nexub/icons@7.2.0

## 7.1.0

### Minor Changes

- d251b2d: 7.1: lock down CI.

  - Releases are built in a job with no secrets. Publishing uses only npm trusted publishing (OIDC) on that build output, and each release now carries an SPDX SBOM on its GitHub release.
  - CodeQL (JavaScript/TypeScript and GitHub Actions) and OpenSSF Scorecard run on every change to `development` and weekly.
  - `Avatar`: after an image fails to load, a new `src` is tried again instead of staying on the fallback.

### Patch Changes

- @nexub/icons@7.1.0
- @nexub/core@7.1.0

## 7.0.1

### Patch Changes

- 3e959a7: Security and bug fixes.

  - `PasswordInput`: revealed text no longer reaches browser spellcheck, autocorrect or autocapitalize (`spellCheck={false}`, `autoCorrect="off"`, `autoCapitalize="off"`, which can't be overridden). `autoComplete` now defaults to `current-password`; pass `autoComplete="new-password"` on sign-up forms.
  - `Progress`: leaving out `value` now renders the indeterminate state as intended (no `aria-valuenow`, a sliding segment). Previously `value` defaulted to 0, so indeterminate never showed. `value={0}` is unchanged.
  - @nexub/icons@7.0.1
  - @nexub/core@7.0.1

## 7.0.0

### Minor Changes

- d13580c: 7.0: consolidate.

  - **Breaking:** `StepIndicator` is removed from @nexub/patterns. Use `<Stepper orientation="vertical" current={…}>` from @nexub/react (`currentStep` becomes `current`; `steps` works as is).
  - **Breaking:** Autocomplete's `mode` prop and its inline layout are removed. The popover (the default since 6.0) is the only layout; for an always-open list, use the Combobox parts.
  - **`nexub-migrate`**: `removed-in-7` now reports any Autocomplete `mode`; `keep-5-defaults` no longer pins `mode="inline"`.
  - See Getting Started → Migrating to 7.0.

### Patch Changes

- @nexub/icons@7.0.0
- @nexub/core@7.0.0

## 6.9.0

### Minor Changes

- 88329d9: 7.0 release candidate.

  - **Deprecated, removed in 7.0**: `StepIndicator` (@nexub/patterns), use `<Stepper orientation="vertical" current={…}>` from @nexub/react; and Autocomplete's `mode="inline"` (and so `mode`), the popover stays.
  - **`Stepper`**: a step's `id` is optional (the label is the key), so a StepIndicator `steps` array works as is.
  - **`nexub-migrate`**: new default rule `removed-in-7` reports `<StepIndicator>` and `<Autocomplete mode="inline">`.
  - Docs: Migrating to 7.0.

### Patch Changes

- @nexub/icons@6.9.0
- @nexub/core@6.9.0

## 6.8.0

### Minor Changes

- 5aec98d: Accessibility proof 4.

  - Screen-reader test scripts (VoiceOver, NVDA) for Form, TreeView, Sortable / Kanban, ResizablePanels and EventCalendar on Foundations → Accessibility.
  - Every 6.x component has Storybook stories, so axe (WCAG 2.2 AA) runs on each in light and dark in CI.
  - RTL keyboard tests: TreeView, ResizablePanels and Kanban follow the reading direction.

### Patch Changes

- @nexub/icons@6.8.0
- @nexub/core@6.8.0

## 6.7.0

### Patch Changes

- Updated dependencies [4d94b73]
  - @nexub/core@6.7.0
  - @nexub/icons@6.7.0

## 6.6.0

### Minor Changes

- 46bd41c: Inbox, export and zoom.

  - **`NotificationCenter`** (new, beta, patterns): a bell with an unread count ("Notifications, 3 unread") that opens the notification list in a popover, with "Mark all as read", dismiss and an empty state. Your app owns the notifications.
  - **`NotificationItem`**: `href` or `onSelect` makes the whole item a link or a button (the dismiss button stays separate).
  - **`toCSV(rows, columns)`** (new): CSV text per RFC 4180 with CRLF line ends. Cells that start like a spreadsheet formula (`=`, `+`, `-`, `@`) get a leading `'`, so exports can't run formulas.
  - **`ChartZoom`** (new, beta): zoom any chart to part of its range with a two-thumb slider and a reset button. Only the wrapper is a client component; charts stay server-rendered.
  - New messages: `notificationCenter`, `unreadNotifications`, `markAllRead`, `noNotifications`, `zoomStart`, `zoomEnd`, `resetZoom`.

### Patch Changes

- Updated dependencies [46bd41c]
  - @nexub/core@6.6.0
  - @nexub/icons@6.6.0

## 6.5.0

### Minor Changes

- efe17f9: Reorder.

  - **`Sortable`** (new, beta): a list people reorder by dragging an item or with Alt+ArrowUp/Down on its handle. Focus stays on the moved item's handle and every move is announced ("Alpha moved to position 3 of 5").
  - **`Kanban`** (new, beta): columns of cards. Drag cards, or Alt+ArrowUp/Down within a column and Alt+ArrowLeft/Right across columns (mirrored in RTL). Columns are regions named by their headings.
  - **`DataTable`**: `onRowOrderChange` adds a row handle column for the same drag and Alt+Arrow moves; `getRowLabel` names rows. Handles hide while a column is sorted.
  - Built on the native drag-and-drop API, the same model as DataTable column reordering: no new dependency.
  - **Icons**: `GripVertical`.
  - New messages: `moveItem`, `reorderHint`, `itemMoved`, `itemMovedToColumn`.

### Patch Changes

- Updated dependencies [efe17f9]
  - @nexub/core@6.5.0
  - @nexub/icons@6.5.0

## 6.4.0

### Minor Changes

- 5839e96: Layout and flow.

  - **`ResizablePanels`** (new, beta): panels with draggable separators (ARIA window splitter). Arrow keys move a focused separator by 5% (mirrored in RTL), Home/End to its limits, Enter back to the default split. `sizes` / `onSizesChange` in percent so your app can persist the layout; `minSizes` per panel; horizontal or vertical.
  - **`Stepper`** (new, beta): progress through a multi-step flow. `current`, `completed`, and `onStepChange` makes reachable steps clickable (linear by default, `nonLinear` to allow any). Each step reads "Step 2 of 4: Billing", with "completed" when done. Horizontal or vertical. It will replace the patterns `StepIndicator` in 7.0.
  - **`ActionBar`** (new, beta): save / cancel that stay in view at the bottom of a long form, with a polite status `message`.
  - New messages: `stepOf`, `stepCompleted`, `resizePanels`.

### Patch Changes

- Updated dependencies [5839e96]
  - @nexub/core@6.4.0
  - @nexub/icons@6.4.0

## 6.3.0

### Minor Changes

- 0290a12: Hierarchy.

  - **`TreeView`** (new, beta): an ARIA tree. Arrow keys move, open and close (mirrored in RTL), Home/End jump, typing finds an item, and the tree is one tab stop. Single selection, or `checkable` with tri-state parents (`checked` lists every checked id). `hasChildren` + `onLoadChildren` load children on first open, with the item `aria-busy` meanwhile.
  - **`DataTable`**: `getSubRows` makes a tree table. The first column gets an expand toggle and indents each level; `expanded` / `defaultExpanded` / `onExpandedChange` control it. With `pagination`, a parent and its children stay on one page.
  - New messages: `expandRow`, `collapseRow`.

### Patch Changes

- Updated dependencies [0290a12]
  - @nexub/core@6.3.0
  - @nexub/icons@6.3.0

## 6.2.0

### Minor Changes

- 653ee48: Time.

  - **`TimePicker`** (new, beta): a time field on the native `<input type="time">`. Value is 24-hour `"HH:mm"`; the display is 12 or 24 hours from the reader's locale; `minuteStep` sets the arrow-key and picker step; phones open their own picker.
  - **`DateTimePicker`** (new, beta): a `DatePicker` and a `TimePicker` that edit one `Date` (local time). `defaultTime` fills the time when the date is picked first; `timeZone` names the zone next to the fields.
  - **`EventCalendar`** (new, beta): month and week grids of events (`{ id, title, start, end?, allDay?, tone? }`). Multi-day events show on each day, month view collapses extras into "N more", the week starts on the locale's first day, and Today / previous / next / Month–Week controls are built in. Display only: `onEventClick` and `onDayClick` hand the action to your app.
  - New messages: `dateLabel`, `timeLabel`, `previousWeek`, `nextWeek`, `calendarView`, `monthView`, `weekView`.

### Patch Changes

- Updated dependencies [653ee48]
  - @nexub/core@6.2.0
  - @nexub/icons@6.2.0

## 6.1.0

### Minor Changes

- 67643af: Forms 2.0.

  - **`Form`** (new, beta): validates on submit with the browser's constraint validation (`required`, `type`, `pattern`, `min`…) plus an optional `validate(data)` for your own rules (zod plugs in here). Messages show on the matching `FormField` by `name`, the first invalid field takes focus, a field's error clears as you edit it, and `onInvalidSubmit` hands the list to `ErrorSummary`. An async `onSubmit` marks the form `aria-busy`; `useForm()` reads `{ errors, submitting }`.
  - **`FormField`**: `Root` with a `name` inside a `Form` picks up that field's error (`invalid`, and `FormField.Error` shows the message when it has no children).
  - **`Fieldset`** (new, beta): native `<fieldset>` and `<legend>` with an optional description; `disabled` disables every control inside.
  - **`InlineEdit`** (new, beta): text that becomes an input on click. Enter or blur saves, Escape reverts, focus returns to the text; a rejected `onSave` promise keeps it open and invalid.
  - **`useUnsavedChanges(dirty)`** (new): asks the browser to confirm before the page unloads while there are unsaved changes.
  - New message: `editField`.

### Patch Changes

- Updated dependencies [67643af]
  - @nexub/core@6.1.0
  - @nexub/icons@6.1.0

## 6.0.0

### Minor Changes

- 5e4fa46: 6.0: enterprise defaults. Three opt-ins from 5.x are now on by default. No component is removed and no prop is renamed. See Migrating to 6.0, and run `npx nexub-migrate src --rules keep-5-defaults --write` to keep 5.x behaviour.

  - **Autocomplete** opens its list in a popover anchored to the field (`mode` defaults to `'popover'`). Set `mode="inline"` for the 5.x inline list.
  - **DataTable / DataTableVirtual** with `enableRowSelection` show the checkbox column, with select-page and "Select all N" (`selectionColumn` defaults to `true`). Set `selectionColumn={false}` if you render your own checkboxes.
  - **FilterBar** names its search field from `searchPlaceholder` (without a trailing "…") when `searchLabel` isn't set, instead of the generic "Search".

### Patch Changes

- @nexub/icons@6.0.0
- @nexub/core@6.0.0

## 5.9.0

### Minor Changes

- c11f400: 6.0 release candidate. Feature freeze: 5.9 adds no components; it prepares the three default changes in 6.0.

  - **Migrating to 6.0** (docs): what changes and what to do. Autocomplete opens in a popover by default, DataTable with `enableRowSelection` shows the checkbox column by default, and FilterBar names its search field from `searchPlaceholder` when `searchLabel` isn't set.
  - **`nexub-migrate --rules keep-5-defaults`**: an opt-in rule that keeps 5.x behaviour by adding `mode="inline"` and `selectionColumn={false}` where 6.0 would change it. Tags with a prop spread are reported, not changed. It is not part of the default run.
  - Prop docs for `Autocomplete mode` and `FilterBar searchLabel` now state their 6.0 defaults.

### Patch Changes

- @nexub/icons@5.9.0
- @nexub/core@5.9.0

## 5.8.0

### Minor Changes

- 151a74b: Accessibility proof for the 5.x components.

  - **`DataTable grid`**: an ARIA grid keyboard model for tables whose cells hold actions. The table becomes one tab stop; Arrow keys move between cells and the controls inside them, Home/End go to the row ends, and Ctrl+Home/End go to the corners. RTL mirrors Left and Right. Works with DataTableVirtual.
  - **Calendar day names** (DatePicker, DateRangePicker): days are now named with Intl's full date ("Monday, November 2, 2026") instead of the ordinal "2nd", so the visible number is part of the name (WCAG 2.5.3, for voice control).
  - **CommandPalette separators** no longer use `role="separator"` inside the listbox (ARIA allows only options and groups there).
  - **axe on open popups**: CI now opens MultiSelect, Autocomplete, SavedViews, DateRangePicker, CommandPalette, AlertDialog Confirm and the DataTable View menu, then scans them. Popups render outside the story root, so they were never scanned before.
  - **Screen-reader test scripts**: step-by-step VoiceOver and NVDA checks for 10 complex components, on the Accessibility conformance page.

### Patch Changes

- @nexub/icons@5.8.0
- @nexub/core@5.8.0

## 5.7.0

### Minor Changes

- 18bbb2e: React Native parity for the 5.x data components.

  - **`DataList`** (React Native): the mobile form of DataTable. One row per record with its key fields (no sideways grid), a Sort sheet (one sort plus direction), and a selection mode with a count and `bulkActions`. Built on FlatList.
  - **`MultiSelect`** (React Native): a field that opens a sheet of checkbox rows, with search above 8 options. The field summarises the picks ("Bug, Design, +3 more").
  - **`FileList`** (React Native): files picked for upload with size, progress, errors, and remove or cancel. Bring your own picker (for example, expo-document-picker).
  - **`FilterSheet`** (React Native): the web FilterBuilder in a sheet. It edits one flat AND/OR list and keeps nested web groups untouched.
  - **Shared filter model**: `FilterGroup`, `FilterRule`, `FilterField`, `filterOperators`, `countFilters`, `emptyFilter`, `newFilterRule` and `isFilterGroup` now live in `@nexub/core`. Both `@nexub/react` and `@nexub/react-native` re-export them, so saved queries move between platforms. No API change for web.
  - New messages: `sortBy`, `sortDirection`, `ascending`, `descending`.
  - Docs: web DataTable, MultiSelect, FilterBuilder and OTP Input pages now show their mobile twins with live previews.

### Patch Changes

- Updated dependencies [18bbb2e]
  - @nexub/core@5.7.0
  - @nexub/icons@5.7.0

## 5.6.0

### Minor Changes

- b71b56f: States and safety.

  - **`EmptyStatePreset`** (new): ready-made empty states (`noData`, `noResults`, `noAccess` for 403, `serverError` for 500, `offline`), with an icon, localised title and description, and optional `actions`. Errors are announced. `EmptyState` itself stays a server component.
  - **`AlertDialog.Confirm`**: type-to-confirm for irreversible actions. The Action button stays disabled until the given `text` (for example, the resource name) is typed.
  - **`OTPInput`** (new, beta): one box per digit with `autocomplete="one-time-code"`, so codes from SMS fill every box. Supports paste-to-fill, Backspace and arrow keys, `onComplete`, `mode="alphanumeric"`, `invalid` and `name` for forms.
  - **`FileUpload.Item`**: `progress` (0–100) shows a bar, `onCancel` swaps the remove button for "Cancel upload" while uploading, and `error` shows why a file failed. Your app does the upload.
  - **Icons**: `Inbox`, `ServerCrash`, `WifiOff`.
  - New messages: `emptyStates`, `typeToConfirm`, `verificationCode`, `uploadProgress`, `cancelUpload`.

### Patch Changes

- Updated dependencies [b71b56f]
  - @nexub/icons@5.6.0
  - @nexub/core@5.6.0

## 5.5.0

### Minor Changes

- 04ff65b: Filters and views.

  - **`FilterBuilder`** (new, beta): builds AND/OR filter queries with nested groups (`maxDepth`, default 1). The output is plain JSON (`FilterGroup` / `FilterRule`), which your app runs. Field types `text`, `number`, `select` and `date` each get their own operators and value input. Helpers: `emptyFilter`, `countFilters`, `isFilterGroup`, `filterOperators`.
  - **`SavedViews`** (new, beta): a menu to switch, save (asks for a name), update and delete views. UI only: your app stores them.
  - **`DateRangePicker`**: `presets` (`true` gives Today, Last 7 days, Last 30 days, Month to date and Last month, or pass your own) and `timeZone`, shown under the calendar and used to count "today". `todayIn(zone)` is exported.
  - **`FilterBar`** (patterns): `activeCount` shows "N filters", and `onClearAll` adds a Clear all button.
  - Docs: removed DateRangePicker props that never existed (`numberOfMonths`, `error`).
  - New messages for presets, the filter builder, saved views and the filter bar. `filterOperators` is one object: overriding it replaces all its labels.

### Patch Changes

- Updated dependencies [04ff65b]
  - @nexub/core@5.5.0
  - @nexub/icons@5.5.0

## 5.4.0

### Minor Changes

- 253949f: DataTable 2.0, part 2: layout and scale.

  - **Resize**: `enableColumnResizing`, with `columnSizing` / `onColumnSizingChange`. Drag a header's edge. The handle is a focusable separator: Arrow keys resize by 16px and double-click resets. RTL-aware.
  - **Reorder**: `enableColumnReordering`, with `columnOrder` / `onColumnOrderChange`. Drag headers, or press Alt+Arrow on a focused header, and the move is announced.
  - **Pin**: `columnPinning` / `onColumnPinningChange` (`{ left, right }`). Pinned columns stay in view with an edge line, and the selection column pins with them.
  - **Sticky header**: `maxHeight` caps the table's height. Rows scroll and the header stays in view.
  - **`DataTableVirtual`** (new, beta), imported from `@nexub/react/DataTableVirtual`: renders only the rows in view, for thousands of rows. Rows carry `aria-rowindex` and the table `aria-rowcount`. It needs `@tanstack/react-virtual`, an optional peer dependency, so apps that don't use it don't install it.
  - Sizes and offsets are set through the CSSOM, not style attributes, so strict-CSP pages work.
  - New messages: `resizeColumn`, `columnMoved`.

### Patch Changes

- Updated dependencies [253949f]
  - @nexub/core@5.4.0
  - @nexub/icons@5.4.0

## 5.3.0

### Minor Changes

- 8988b87: DataTable 2.0, part 1: selection and density.

  - **`selectionColumn`** (with `enableRowSelection`): a checkbox column. The header checkbox selects the page and shows a mixed state for partial selections. With pagination, a selected page offers "Select all N" across pages. On by default from 6.0.
  - **Controlled selection**: `rowSelection` / `onRowSelectionChange` and `getRowId` for stable ids.
  - **`bulkActions(rows, clear)`**: a floating bar while rows are selected, with the count (announced), your actions and a clear button.
  - **Multi-sort order**: Shift+click sorts by more columns. Each sorted header shows its order (1, 2…), which is also read out.
  - **Density**: `density` / `defaultDensity` / `onDensityChange` (`comfortable` or `compact`).
  - **Column visibility**: `columnVisibility` / `onColumnVisibilityChange`.
  - **`viewOptions`**: a "View" menu for density and which columns show. `toolbar` puts your own content (filters, a title) in the same row.
  - New messages: `selectRow`, `selectAllOnPage`, `selectedCount`, `selectAllRows`, `clearSelection`, `view`, `density`, `comfortable`, `compact`, `columns`, `sortOrder`.

### Patch Changes

- Updated dependencies [8988b87]
  - @nexub/core@5.3.0
  - @nexub/icons@5.3.0

## 5.2.0

### Minor Changes

- 5f2ef4d: Combobox 2.0 and MultiSelect.

  - **`MultiSelect`** (new, beta): pick several options, shown as chips in the field. Search filters the list. Extra chips collapse into "+N more" (`maxVisibleChips`, default 3). Backspace in an empty field removes the last chip. Options carry `aria-checked`, and each chip has a "Remove ‹label›" button. Also supports `onInputChange` for fetching as you type, `onCreate` and `loading`.
  - **`Autocomplete`**: `mode="popover"` turns it into a field whose list opens below it while typing. `aria-expanded` follows the list. Inline stays the default until 6.0. New `onCreate` adds a "Create “text”" option, and `aria-label` and `disabled` are supported.
  - **Loading** in Autocomplete and MultiSelect shows skeleton rows instead of text. "Loading" is still announced.
  - **`Chip`**: new `removeLabel` prop for the dismiss button's accessible name.
  - New messages: `createOption`, `removeOption`.

### Patch Changes

- Updated dependencies [5f2ef4d]
  - @nexub/core@5.2.0
  - @nexub/icons@5.2.0

## 5.1.0

### Minor Changes

- 60fed18: Audit fixes and quick wins.

  Bug fixes:
  - **`FileUpload`**: dropped files now go through the same `accept` check as the file picker. Before, a drop let any file type in. The check covers MIME types, wildcards (`image/*`) and extensions (`.pdf`), and is exported as `fileAccepted`. It's a UX filter, so keep validating on the server.
  - **`Autocomplete`**: new `inputValue` and `onInputChange` props, so apps can fetch options as the user types. With `onInputChange` set, the options are shown as given, without built-in filtering.
  - **`FilterBar`**: the search field now has an accessible name (`searchLabel`, defaulting to the localised "Search"). It's now a `SearchInput` with a clear button and a localised placeholder.

  New:
  - **`FileUpload.Root`**: `maxSize` (bytes) and `onReject`. Files rejected for type, size or `maxFiles` get a message under the drop zone that screen readers announce. New messages: `fileTypeRejected`, `fileTooLarge`, `tooManyFiles`.
  - **`Toaster`**: `position` prop with six positions (`top-start` … `bottom-end`). Start and end follow the reading direction. Default is still `top-end`.
  - **`Drawer.Header` and `Drawer.Footer`** are sticky on solid panels, so long content scrolls under them. Glass panels are unchanged.
  - **`CommandPalette.Root`**: `shortcut` prop. For example, `shortcut="k"` toggles the palette with Cmd+K or Ctrl+K. Off by default.
  - **`Breadcrumb.Trail`**: builds a breadcrumb from `items` and moves the middle of long paths into a "More" menu (`maxItems`, default 4).

### Patch Changes

- Updated dependencies [60fed18]
  - @nexub/core@5.1.0
  - @nexub/icons@5.1.0

## 5.0.1

### Patch Changes

- b5a4915: Combobox and Autocomplete no longer scroll the page to their highlighted item when they mount. An inline list below the fold used to pull the window down to itself on load; the highlighted item now scrolls into view inside the list only.
  - @nexub/icons@5.0.1
  - @nexub/core@5.0.1

## 5.0.0

### Minor Changes

- 539443c: 5.0: Vivid by default, React 19.

  - **Vivid is the default expression.** `ThemeProvider` sets `data-expression="vivid"` on `<html>` when the app has not set one. Import `@nexub/themes/vivid` to see it. Keep the 4.x look with `data-expression="calm"` on `<html>` or `<ThemeProvider defaultExpression="calm">`. Calm stays fully supported.
  - **React 19 required.** `react` and `react-dom` peers are now `>=19 <20` in `@nexub/react`, `@nexub/patterns` and `@nexub/marketing`.
  - The 4.9 development warnings are removed. No component API changes. See /getting-started/migrating-to-5.

### Patch Changes

- @nexub/icons@5.0.0
- @nexub/core@5.0.0

## 4.9.0

### Minor Changes

- 36e3ece: 5.0 release candidate. The API is frozen until 5.0, which changes only what this release warns about.

  - **Vivid becomes the default in 5.0** for apps that do not set `data-expression`. `data-expression="calm"` is now an explicit value: set it on `<html>` to keep today's look after 5.0. `ThemeProvider` warns once in development when no `data-expression` is set.
  - **React 18 support is deprecated;** 5.0 requires React 19. `ThemeProvider` warns once in development on React 18.
  - New guide: Getting started → Migrating to 5.0.

### Patch Changes

- @nexub/icons@4.9.0
- @nexub/core@4.9.0

## 4.8.0

### Minor Changes

- c8eee68: Agent UI kit.

  - **`PlanTracker`**: an agent's plan as ordered steps (done, active, pending, failed), with each status read out and `aria-current="step"` on the active one.
  - **`ToolCall`**: one tool call, its name and a status badge, expandable to its input and output. A native `<details>`, so it opens from the keyboard with no JavaScript.
  - **`ApprovalCard`**: the agent asks before it acts. Approve or Deny, called back once, with the outcome announced.
  - **`DiffView`**: a unified diff for proposed changes, with added and removed lines spelled out for screen readers.
  - `PlanTracker`, `ToolCall` and `DiffView` are server components.

### Patch Changes

- @nexub/icons@4.8.0
- @nexub/core@4.8.0

## 4.7.0

### Minor Changes

- d55cacc: Docs site remix and `useScopedSeed`.

  - **`useScopedSeed(ref, seed)`**: recolours one element and everything inside it from a brand seed, like `<ThemeProvider seed>` but scoped, for previewing a customer brand on one card or section. CSP-safe (CSSOM) and lazy-loads `@nexub/tokens/seed`.
  - **nexub.design landing:** the hero now runs on the library itself, with `Aurora` and Vivid. A "Remix this page" bar recolours it live from six brand seeds and switches between Calm and Vivid, with a link to the theme builder.

### Patch Changes

- @nexub/icons@4.7.0
- @nexub/core@4.7.0

## 4.6.0

### Minor Changes

- be4e1b5: Shape, Glass 3.0 and interactive legends.

  - **Squircle corners:** `data-shape="squircle"` on any area gives its rounded corners the continuous, Apple-style curve where CSS `corner-shape` is supported; other browsers keep normal round corners.
  - **Glass 3.0 edge:** a specular rim that catches light like a lens. On by default for glass surfaces under `data-expression="vivid"`; anywhere else add `nx-glass-edge`. Off for reduced transparency and forced colours.
  - **`ChartToggle`:** wraps any chart with a legend whose entries are toggle buttons (`aria-pressed`). Colours stay stable as series hide, and the last series always stays on.

### Patch Changes

- @nexub/icons@4.6.0
- @nexub/core@4.6.0

## 4.5.0

### Minor Changes

- d100be5: Charts 2.0.

  - **`Gauge`**: progress toward a target on a 270° arc, with the value in the centre.
  - **`Heatmap`**: intensity over a grid (activity by weekday and week, load by hour) in seven steps of the sequential chart palette.
  - **`Funnel`**: drop-off through ordered steps, with conversion from the first step in the data table.
  - **`KpiTile`**: a headline number with its change versus last period (green or red, `invert` for metrics where down is good) and a sparkline.
  - **Crosshair**: hovering a category in `BarChart` and `LineChart` now draws a vertical guide through it alongside the tooltip.
  - All are server components with no style attributes, palette colours, and a hidden table or caption for screen readers.

### Patch Changes

- @nexub/icons@4.5.0
- @nexub/core@4.5.0

## 4.4.0

### Minor Changes

- 4738403: Page and state transitions.

  - **`SharedElement`**: gives its child a `view-transition-name` (through the CSSOM, so CSP-safe). Wrap the same thing on both sides, say a list avatar and the detail avatar, run the change in `startViewTransition()`, and the browser morphs one into the other.
  - **`ScrollProgress`**: a thin bar along the top that fills as the page scrolls, driven by a CSS scroll timeline. No JavaScript, server component, the Vivid gradient under `data-expression="vivid"`. Hidden where unsupported and under reduced motion.
  - **`FloatingInput`**: the label sits inside the empty field and floats above the value on focus or input. Pure CSS, server-safe, and the label stays a real `<label>`.

### Patch Changes

- @nexub/icons@4.4.0
- @nexub/core@4.4.0

## 4.3.0

### Minor Changes

- f2ee0a3: Micro-interactions.

  - **`Card effect="tilt"`**: the card leans toward the pointer in 3D while the sheen catches the light.
  - **`Button magnetic`**: the button drifts a few pixels toward the pointer. For one key action per screen.
  - **`Celebrate`**: a short confetti burst in the chart palette for a real win (first payment, onboarding done). Decorative, so announce the win in text too.
  - **Pure CSS details:** the Switch thumb stretches toward where it is going while pressed; a field shakes once when it becomes invalid (`aria-invalid`); the focus ring on controls pops out instead of appearing.
  - Pointer effects run only with a fine pointer; everything is off under reduced motion. Pointer positions go through the CSSOM, so it all stays strict-CSP safe.

### Patch Changes

- @nexub/icons@4.3.0
- @nexub/core@4.3.0

## 4.2.0

### Minor Changes

- b3425fe: Vivid: the opt-in expressive layer.

  - **`@nexub/themes/vivid`** with `data-expression="vivid"` on `<html>` or any area. Everything is scoped to that attribute, so apps that never set it are unchanged.
  - **Accent gradient** from your primary colour, sweeping 50° round the hue wheel at the same lightness (blue to violet, green to teal), so every brand gets its own pair and on-primary text keeps its contrast. Filled buttons get the gradient, a soft accent glow and a small lift on hover; switches, checkboxes, radios and progress bars use it too.
  - **Tinted depth:** elevation shadows take the accent instead of grey, and interactive cards pick up a gradient edge and glow on hover. Controls get a soft accent halo around the focus ring.
  - **`Aurora`**: a new decorative background of slow-drifting colour fields from your accent roles (deeper and more saturated in dark mode). Server component, `aria-hidden`; still under reduced motion, hidden in forced colours.
  - High contrast turns the gradients into flat fills and removes the glow. Browsers without CSS relative colours keep the flat fills.
  - `Button` and `Card` now expose `data-variant` as a styling hook.
  - New docs page: Foundations → Expression, with Calm and Vivid side by side.

### Patch Changes

- @nexub/icons@4.2.0
- @nexub/core@4.2.0

## 4.1.0

### Minor Changes

- f808dce: Quality first: full test coverage and interactive charts.

  - **Every component is now covered by the automated accessibility run.** The 24 components and marketing sections that had no Storybook story (the charts, MoneyInput, NavigationRail, Sheet, SplitButton, Float, Marquee, Reveal and every `@nexub/marketing` section) now have one, so axe-core (WCAG 2.2 A/AA, light and dark) and the screenshot suite run on them on every change. `@nexub/react/accessibility.json` reports 116 of 116 components covered.
  - **Charts: negative values.** `BarChart` and `LineChart` take values below zero: the axis spans zero, a zero line is drawn, and bars grow up or down from it (stacked bars stack positives and negatives separately). New `niceDomain(values)` helper.
  - **Charts: hover tooltip.** Hovering a category highlights it and shows every series value, built from CSS over the plot, so the charts stay server components with no JavaScript and no style attributes. Screen readers keep the data table.
  - **Charts: draw-in.** Bars grow from the zero line and lines reveal left to right on first paint (`.nx-chart-bar`, `.nx-chart-line` in `@nexub/themes`), off under reduced motion.
  - **MarketingNav accessibility (WCAG 2.5.3 Label in Name).** The logo link no longer overrides its name with "Home"; it takes the logo's own name ("Nexub"), so it matches the visible wordmark. `logoLabel` still overrides it. The country switcher's name now starts with the visible code ("SG, Choose country: Singapore").

### Patch Changes

- @nexub/icons@4.1.0
- @nexub/core@4.1.0

## 4.0.0

### Patch Changes

- @nexub/icons@4.0.0
- @nexub/core@4.0.0

## 3.9.0

### Patch Changes

- @nexub/icons@3.9.0
- @nexub/core@3.9.0

## 3.8.0

### Minor Changes

- d9f23e4: Accessibility conformance report.

  - **`@nexub/react/accessibility.json`**: a WCAG 2.2 AA conformance report for every component and pattern, generated from the test suite and the docs at each release. Per component: the automated result (axe-core WCAG 2.2 A/AA on every Storybook story in light and dark: pass, pass with a documented exception, or not covered), the documented keyboard behaviour and the screen-reader notes. It also states the method and lists every accepted exception, for procurement and audit tooling.
  - **Docs page**: Foundations → Accessibility shows the report, with counts and a row per component. It is honest about the gaps: components no story renders yet are marked "not covered", and recorded screen-reader sessions are not published yet.

### Patch Changes

- @nexub/icons@3.8.0
- @nexub/core@3.8.0

## 3.7.0

### Patch Changes

- @nexub/icons@3.7.0
- @nexub/core@3.7.0

## 3.6.0

### Patch Changes

- @nexub/icons@3.6.0
- @nexub/core@3.6.0

## 3.5.0

### Patch Changes

- 488f288: `Toaster` clears its pending "remove from the store" timers when it unmounts, so none fires after the tree is gone (it could throw in test environments after teardown).
  - @nexub/icons@3.5.0
  - @nexub/core@3.5.0

## 3.4.0

### Patch Changes

- @nexub/icons@3.4.0
- @nexub/core@3.4.0

## 3.3.0

### Patch Changes

- @nexub/icons@3.3.0
- @nexub/core@3.3.0

## 3.2.0

### Minor Changes

- ca3f2f1: Charts kit.

  - **`BarChart`** (grouped or `stacked`), **`LineChart`** (optional `area`), **`DonutChart`** (with a `center` slot), **`Sparkline`** and **`ChartLegend`**. Charts take `data` rows, an `index` key for the categories and a `series` list (`{ key, label?, color? }`), and colour each series from the categorical `--color-chart-1…8` palette, so they follow light, dark, high contrast and every product brand.
  - **Server components with no dependencies.** The charts are plain SVG with no hooks, so they render in React Server Components and ship no JavaScript (3.5 kB gzip for the whole kit). Geometry is SVG attributes only, so the server HTML is valid under a strict CSP.
  - **Accessible by default.** Each chart is a `figure` named by `title`, with a visually hidden data table holding every value. The legend and table name each series, so colour is never the only cue. Axis labels mirror in RTL.
  - Import from `@nexub/react` or per component from `@nexub/react/Chart`. Values are 0 or more; hover text is the native SVG title.

### Patch Changes

- @nexub/icons@3.2.0
- @nexub/core@3.2.0

## 3.1.0

### Minor Changes

- 9bf12bc: Marketing mode and server components.

  - **Server components.** `@nexub/react` is now compiled one file per module, each with its own `'use client'` or none, so presentational components (Heading, Text, Container, Section, Stack, Badge, EyebrowChip, Logo, Float, Marquee) render as React Server Components and interactive ones stay client components. Every component can be imported on its own (`@nexub/react/Button`), and `cn` from `@nexub/react/cn`. In Next.js, import per component or set `optimizePackageImports`: a page with Hero, StatBand and CTABand went from 181 kB to 19.4 kB of page JavaScript. `SplitButton` is a client component. Nothing changes for client-only apps.
  - **New package `@nexub/marketing`**: Hero, SectionHeader, LogoStrip, StatBand and StatBandItem, TestimonialGrid and TestimonialCard, ProductGrid and ProductCard, HowItWorks, FeatureSplit, CTABand, FAQ, PricingTable, MarketingNav (mega-menu, country switcher, mobile sheet) and MarketingFooter (tools marquee). Server components except the nav, pricing and FAQ.
  - **`@nexub/themes/marketing`**: the nexub.com look, only under `data-mode="marketing"`, so apps that don't set it see no change. Heavier headings, the hero backdrop, accent line, motion (rise, reveal, float, drift, ping, marquee, bar fill) on the spring tokens, and nothing moves under reduced motion.
  - **`@nexub/themes/core`**: `base` without the fonts and the page backdrop, for apps that bring their own (Next.js `next/font` sets `--font-family-sans` and `--font-family-display`). `base` is unchanged. `@nexub/themes/fonts` is exported too.
  - **Tokens**: a `marketing` group (hero button gradient on primary tones 45 → 40, glow, eyebrow gradient, 24px showcase card radius and shadows, floating-card shadow, accent line, lifts), the `display-xl` type role (64/68, 800) and `container-marketing` (1280px).
  - **Components**: `Button variant="hero"`, `Card variant="showcase"` with `accent`, `EyebrowChip variant="gradient"` and `live`, `Container size="marketing"`, `NumberTicker countOnView`, and the new `Reveal`, `Float` and `Marquee`. Each looks like its plain variant outside marketing mode.
  - **Patterns**: `PlanCard` takes `ctaHref` to make its button a link.
  - **React Native**: the `display-xl` role maps to `largeTitle`.

### Patch Changes

- @nexub/icons@3.1.0
- @nexub/core@3.1.0

## 3.0.0

### Minor Changes

- 1ea35c1: **Breaking:** `Banner`, `Callout`, `Tag` and `StatusPill` are removed, along with `BannerProps`, `CalloutProps`, `TagProps`, `StatusPillProps`, `bannerVariants`, `calloutVariants`, `tagVariants` and `statusPillVariants`. They had been deprecated since 1.1. Use `Alert` and `<Badge variant="soft">` instead. `npx nexub-migrate src --write` rewrites them, and reports the few uses it can't rewrite (`StatusPill dot`, the `*Variants` exports, uses outside JSX). See the Migrating to 3.0 page.

### Patch Changes

- @nexub/icons@3.0.0
- @nexub/core@3.0.0

## 2.9.0

### Patch Changes

- @nexub/icons@2.9.0
- @nexub/core@2.9.0

## 2.8.0

### Minor Changes

- e85caa3: API consistency. A shared `Size` type (`'sm' | 'md' | 'lg'`) is exported and used by Flag, Label, SegmentedControl, NumberInput, CountryBadge and Logo; Amount and Dialog extend it. `PasswordInput` gains `visible`, `defaultVisible` and `onVisibleChange` so the reveal toggle can be controlled. `SearchInput` now uses `useControllableState`, with no change in behaviour.
- 1ad3138: Dependency upgrades. `@nexub/icons` now uses lucide-react 1.x; every exported icon keeps its name, and a few glyphs are redrawn upstream. `DatePicker` and `DateRangePicker` use react-day-picker 10; their props and behaviour are unchanged. The packages are now built with TypeScript 6.0, tsup 9 and vite 8.

### Patch Changes

- Updated dependencies [1ad3138]
  - @nexub/icons@2.8.0
  - @nexub/core@2.8.0

## 2.7.0

### Minor Changes

- 3ca7a3f: Component token tier. Button, the text fields (Input, Textarea, Select), Card and Badge now read component tokens such as `--button-filled-bg`, `--field-border` and `--card-radius`, each falling back to the role it used before, so nothing changes by default. Set one on any element to restyle that component below it, without changing the roles other components share. The tokens are unset by default, so nested `data-theme`, `data-contrast` and `data-product` keep working. The list is published in DTCG format as `@nexub/tokens/json/component`, and a test keeps it in step with the components.
- c8df535: `ThemeScript` takes an optional `contrastStorageKey`. When set, a stored contrast level (`standard`, `medium` or `high`) is applied as `data-contrast` before first paint, so a saved contrast choice doesn't flash. The docs header now has a contrast switcher (Auto, Medium, High) that uses it.

### Patch Changes

- @nexub/icons@2.7.0
- @nexub/core@2.7.0

## 2.6.0

### Minor Changes

- 43c5314: Prebuilt CSS: `import '@nexub/react/styles.css'` gives you every style the components need (themes, product brands, the Inter and Plus Jakarta Sans fonts, the utilities they use), so you can use `@nexub/react` without Tailwind. It's all in cascade layers, so your own CSS always wins. Apps already on Tailwind 3 or 4 with the Nexub preset don't need it and keep working as before.
- 9d8bc9b: `cn()` now uses tailwind-merge 3. Class merging is unchanged: every `cn()` call made across the test suite (421 distinct inputs) gives the same result as on tailwind-merge 2. A bare `outline` still counts as the outline style, as Tailwind 3 reads it, so focus rings keep working in Tailwind 3 apps.

### Patch Changes

- @nexub/icons@2.6.0
- @nexub/core@2.6.0

## 2.5.0

### Minor Changes

- 3363ede: Start of the 3.0 runway (2.5.0).

  - `Banner`, `Callout`, `Tag` and `StatusPill` now log a one-time `console.warn` in development naming their replacement (`Alert` or `Badge`) and the 3.0 removal, as GOVERNANCE.md requires before a removal. Production builds stay silent.
  - `NotificationItem` and `ActivityFeed` take their accessible labels from `NexubProvider` messages: new keys `unread`, `dismissNotification` and `activityFeed`. The English defaults are unchanged.

### Patch Changes

- Updated dependencies [3363ede]
- Updated dependencies [9a97fb4]
  - @nexub/core@2.5.0
  - @nexub/icons@2.5.0

## 2.4.0

### Minor Changes

- 89acedb: Release hardening (2.4.0). No API changes.

  - Each `@nexub/react-native` preview example is now checked on a real iOS simulator and Android emulator against committed screenshot baselines, so an unintended visual change fails CI the way web visual regression already does. The docs show the same screenshots under "On device" on native component pages.
  - Deprecated components (Banner, Callout, Tag, StatusPill) now have a removal target: 3.0. See GOVERNANCE.md for the status lifecycle (alpha → beta → stable → deprecated) and the deprecation policy.

### Patch Changes

- da054ef: Governance and component status. New `GOVERNANCE.md`: RFCs (when they are required and a template), who decides, the `alpha → beta → stable → deprecated` lifecycle with promotion criteria, and the deprecation policy (deprecate in a minor, remove only in the next major). The `@deprecated` JSDoc on `Banner`, `Callout`, `Tag` and `StatusPill` now says their removal is planned in 3.0 (it said 1.0); no behaviour change. The docs show a status badge on every component page, including Alpha on the React Native pages, and a "Deprecated — removal planned in 3.0" notice with the replacement on deprecated ones; the AI references in `@nexub/mcp` carry the same removal note.
  - @nexub/icons@2.4.0
  - @nexub/core@2.4.0

## 2.3.1

### Patch Changes

- c67c72a: Published with npm trusted publishing (OIDC) from the `Nexub-AI/nexub-ds` release workflow, so every version now carries npm provenance: you can check on npmjs.com that it was built from this repository's source. No code changes.
- Updated dependencies [c67c72a]
  - @nexub/icons@2.3.1
  - @nexub/core@2.3.1

## 2.3.0

### Minor Changes

- 5771f93: `Sidebar.Footer` now sticks to the bottom of the sidebar (sidebar surface, top border) while the items scroll. `SettingsLayout` takes a new `navFooter` prop, pinned to the bottom of the section sidebar and the phone section menu, e.g. `navFooter="v1.2.0 · Updated 21 Oct 2026"`.

### Patch Changes

- 23d164c: Tailwind CSS 4 support. Consumers on Tailwind 3 are unaffected: keep using the `@nexub/tokens/tailwind` preset.

  - `@nexub/tokens`: the optional `tailwindcss` peer now accepts `^3.0.0 || ^4.0.0`. The v4 theme (`@import "@nexub/tokens/tailwind.css"`) now renders like the v3 preset in two places where it did not:
    - `max-w-sm` … `max-w-2xl` are Tailwind's own scale again (24rem … 42rem). Before, they picked up the Nexub `--container-*` layout tokens of the same name and rendered much wider. `max-w-container-*` still map to the tokens.
    - `text-xs` … `text-4xl` keep v3's line-height lengths (`text-sm` = 1.25rem) instead of v4's unitless ratios, so components nested in `text-sm` (a badge in a table cell, for example) keep their height.
  - `@nexub/themes`: `base.css` gives buttons the pointer cursor that Tailwind 3's preflight set and Tailwind 4's no longer does. It has zero specificity, so `cursor-*` utilities still win.
  - `@nexub/react`: `Pagination` page buttons set `tabular-nums` themselves. The nav already asked for tabular figures, but on Tailwind 3 the buttons never inherited them; on Tailwind 4 they did. Both now show tabular figures.
  - The docs site and Storybook are now built with Tailwind 4. Getting Started documents both setups, including importing the theme CSS into the `base` layer on v4.
  - @nexub/icons@2.3.0
  - @nexub/core@2.3.0

## 2.2.0

### Minor Changes

- 8226753: **Motion on the spring tokens, web and native:**

  - `Fade`, `Slide`, `Scale` and `Collapse` ride the spring tokens: opacity on `effects`, movement on `spatial`, and a quicker exit that never overshoots. `duration` maps to fast / default / slow springs. Passing `easing` keeps the old duration + easing tokens, so existing code can opt out. Under reduced motion they keep the fade and drop travel and scale.
  - `Drawer` / `Sheet` slide on the springs instead of vaul's fixed 0.5 s curve. Exit is quicker, and the panel fades instead of sliding under reduced motion.
  - New `ListTransition`: keyed items grow in, and removed items collapse and fade out in place. It works as `<ListTransition as="ul" itemAs="li">`.
  - New `SkeletonSwap`: crossfades from a skeleton to the loaded content and sets `aria-busy` while loading.
  - New `usePrefersReducedMotion()` hook.
  - `@nexub/themes/base`: `nx-stagger` (children rise in 40 ms apart), plus the `nx-list-item` and `nx-swap` keyframes the components use.
  - `@nexub/react-native`: `nxEnter`, `nxExit`, `nxLayout` (Reanimated layout animations) and `nxSpring` (a `withSpring` config), built from the same spring tokens. All of them follow the OS Reduce Motion setting.
  - Native animations:
    - Toast and Banner animate in and out.
    - `ListSection` rows grow in and fade out while the other rows glide into place.
    - `SwipeableRow` slides out toward the start edge when removed.
    - `Chip` glides to its new width and its check pops in.
    - The `SegmentedControl` pill slides between segments.
    - `Amount` has an opt-in `animate` prop.
    - Skeleton pulses at the web rhythm.

### Patch Changes

- @nexub/icons@2.2.0
- @nexub/core@2.2.0

## 2.1.0

### Minor Changes

- 736b9a5: **React Native support, foundations** (MOBILE_PLAN.md, phase M1):

  - New `@nexub/core`: the strings, locale direction, money formatting and shared prop types (`ToneValue`, `GlassMode`, …), now shared by web and native. `@nexub/react` re-exports everything it moved, so the web API is unchanged.
  - `@nexub/tokens/native`: tokens for React Native. Dimensions as dp numbers, colour roles resolved to hex per contrast level × scheme (plus product remaps), elevation as per-scheme `boxShadow`, and springs as Reanimated configs. A test keeps them equal to the CSS.
  - `@nexub/tokens/seed`: `createSeedRoles(seed)` returns the seeded family as `{ light, dark }` hex, for native.
  - `@nexub/icons/native`: the same icon names as `@nexub/icons`, on `lucide-react-native` (an optional peer).
  - New `@nexub/react-native` (alpha):
    - `NexubNativeProvider`: scheme, contrast (follows iOS Increase Contrast / Android high-contrast text), product, seed, glass dial (off under Reduce Transparency), Reduce Motion, haptics, locale, RTL and strings.
    - Primitives: `Text`/`Heading` (role type, Dynamic Type ramps), `Pressable` (state layer + 0.97 press spring + semantic haptics), `Surface` (tonal tiers, elevation, native Liquid Glass on iOS 26+ with a solid fallback), `Box`/`Stack`/`Inline`, `Icon` and `ScreenContainer`.
    - `nexubFonts` for `useFonts` (Inter, Plus Jakarta Sans, Geist Mono; OFL).

### Patch Changes

- Updated dependencies [c5cd6c5]
- Updated dependencies [736b9a5]
- Updated dependencies [080d2a4]
  - @nexub/core@2.1.0
  - @nexub/icons@2.1.0

## 2.0.0

### Patch Changes

- @nexub/icons@2.0.0

## 1.9.0

### Minor Changes

- 842ab9c: 1.9.0 — foundations (ENHANCEMENTS_PLAN.md release tracker).

  - **Brand theming from a seed colour.** `ThemeProvider seed="#e4572e"` (and `seedTarget="tertiary"` for a product brand) regenerates the accent roles at runtime with the same HCT tone table as the built-in themes, so contrast pairs stay AA in light, dark and every contrast level. The colour maths loads lazily, only when `seed` is set, and is applied through the CSSOM (strict-CSP safe). For SSR, `createSeedTheme()` / `createSeedThemeCss()` from the new `@nexub/tokens/seed` entry give the same values as data or CSS.
  - **Tailwind v4.** `@import "@nexub/tokens/tailwind.css"` after `@import "tailwindcss"` gives v4 apps the same utilities as the v3 preset (colour roles, shapes, elevation, type roles, spring timings, spacing), generated from the same token data and tested against Tailwind 4.3. The v3 preset is unchanged.

### Patch Changes

- @nexub/icons@1.9.0

## 1.8.0

### Minor Changes

- 2e931b7: 1.8.0 — adoption (ENHANCEMENTS_PLAN.md release tracker).

  - **`npx nexub-migrate`** (ships in `@nexub/tokens`): moves app code onto current conventions — legacy colour names → roles, physical → logical (RTL) classes; reports tailwindcss-animate classes and dead `[var(--x)]/NN` opacity modifiers. Dry run by default, `--write` to apply, `--check` for CI.
  - **Upgrading guide** and an **example dashboard** in the docs, built only from public APIs.
  - **DataTable**: `DataTableColumn<T>` type export, column alignment (`meta.align`), `caption`/`captionHidden`, `aria-label` on the table itself, translatable pager; sort buttons no longer submit forms; translatable empty state (default text is now "No results found."). Note: the `ColumnMeta` augmentation adds an `align` field to TanStack's column meta.
  - **Table.Root** is keyboard-scrollable (named region) when it overflows. **Kbd** keeps shortcut order in RTL. **NumberTicker** no longer reverses digits in RTL.
  - **StatCard** `sentiment` (colour independent of the arrow); **PageHeader** `level`; **SplitButton** `status="loading"` disables the menu toggle.
  - **AppHeader** `position` (`fixed` default, `sticky`, `static`) and translatable strings via NexubProvider.

### Patch Changes

- @nexub/icons@1.8.0

## 1.7.0

### Minor Changes

- 839c92c: 1.7.0 — hardening (ENHANCEMENTS_PLAN.md release tracker).

  - **Date pickers follow the reader.** `DatePicker` / `DateRangePicker` take a date-fns `locale` (or `NexubProvider dateLocale`) for month and weekday names, week start and the trigger format, follow `dir` (arrows and range bands flip in RTL), and their calendar labels are translatable messages.
  - **FileUpload** is a native `<label>` around the file input: one control with the visible text as its name (no nested buttons), keyboard and click open the picker natively, and file sizes format with `Intl` in the active locale.
  - **Accessibility fixes found by automated checks over every story:** a nameless `Avatar` is decorative (`aria-hidden`) instead of an unnamed image; `ScrollArea` viewports are keyboard-scrollable; `ActivityFeed` is a plain list (its `feed` role broke list semantics); the `NotificationItem` unread dot has an image role.
  - `Toast.Root` follows the finger when swiped, and toasts swipe toward the inline end in RTL.
  - Releases publish with npm trusted publishing only — no long-lived npm token.

### Patch Changes

- @nexub/icons@1.7.0

## 1.6.0

### Minor Changes

- f34aaa2: Dependency refresh (Radix UI, date-fns, React 19.3 floor). With `@radix-ui/react-toggle-group` 1.2, `ToggleGroup` and `SegmentedControl` expose better ARIA roles: a single-select root is now `role="radiogroup"` with `role="radio"` / `aria-checked` items (was `group` / `aria-pressed`), and a multi-select root is `role="toolbar"`. Update any tests or selectors that query `role="group"` on these components.
- d42a650: Wave 1 — secure and consistent (ENHANCEMENTS_PLAN.md).

  - **Strict CSP.** Layout and text components render scale values as classes, so server HTML carries no `style` attribute (blocked under `style-src` without `'unsafe-inline'`): `Stack`/`Flex`/`Grid` (`gap`, `align`, `justify`, `cols`, `rows`), `Text` `lineClamp` 1–6, `Heading`/`Label`/`HelperText` `tone`, `AspectRatio` common ratios, `Skeleton` defaults, `GradientDivider`, auto-growing `Textarea`. Off-scale values still fall back to inline style. `Progress` sets its fill through the CSSOM.
  - **Every component on Calm Depth.** The ~45 components the refresh hadn't reached now use colour roles, shape and elevation tokens, the global focus ring, colour-based disabled states and the state layer. Brand tones (`leap`, `bookub`, `payub`, `founderub`) now tint text in `Heading`, `Label`, `HelperText` and `EyebrowChip` instead of falling back.
  - **Brand accent roles.** `--color-leap`, `--color-on-leap`, `--color-leap-container`, `--color-on-leap-container` (and the same for `bookub`, `payub`, `founderub`), with light/dark and high-contrast values, plus Tailwind colours of the same names. New `--gradient-brand-vertical`.
  - **Spring enter/exit.** Overlays, menus, tooltips and toasts animate with `nx-motion` (themes/base.css): opacity on the effects spring, scale and travel on the spatial spring, quicker exits, and a crossfade-only fallback under reduced motion. Components no longer depend on `tailwindcss-animate` (the preset still registers it for your own classes).

- 28bced6: Wave 2 — cards, effects and motion (ENHANCEMENTS_PLAN.md).

  - **Cards.** `Card variant="interactive"` lifts 2px on a spring with elevation 1 → 2 and sinks on press (`nx-lift`; hover only where a real pointer hovers). Opt-in `effect="sheen"`: a soft light and rim follow the pointer (off for touch, reduced motion and reduced transparency). New `CardLink` makes the whole card one link with the focus ring on the card. New `usePointerSheen` hook.
  - **New components.** `RadioCardGroup`/`RadioCard` and `CheckboxCard` (selectable cards with a springing check badge), `MediaCard` (image with a glass caption and optional stretched link), `NumberTicker` (rolling digits; `Amount animate`, `StatCard animate`), and `BentoGrid`/`BentoTile` in patterns (container-query tiles).
  - **Toasts stack.** `Toaster` shows the newest toast with older ones peeking behind it and fans them out on hover or focus (timers pause meanwhile). New props `expand` and `visibleToasts`. Closed toasts are now removed from the store.
  - **Motion.** Checkbox checks draw in; `nx-reveal` crossfades content in; `AppHeader condense` shrinks the bar on scroll with a CSS scroll timeline; opt-in page transitions via `@nexub/themes/view-transitions` and `startViewTransition()`. Tooltips and hover cards share hover-intent delays. Under reduced motion, overlays now keep a short crossfade instead of popping in.
  - **Tokens.** New `--color-scrim` role.

- c57d385: Wave 3 — colour and UX (ENHANCEMENTS_PLAN.md).

  - **Data-viz colour.** `--color-chart-1..8` are now generated, light/dark aware, ≥3:1 on surfaces and tested to stay distinguishable under protanopia, deuteranopia and tritanopia (CIEDE2000 ≥ 10 between neighbours). New sequential `--color-chart-seq-1..7` and diverging `--color-chart-div-1..7`; Tailwind `chart` colours follow.
  - **Wide gamut.** On P3 displays the accent fills (primary, tertiary, semantic and brand accents) gain ~18% chroma via relative colour syntax; lightness — and so contrast — is unchanged.
  - **Medium contrast.** `data-contrast="medium"` sits between standard and high, AA-tested everywhere.
  - **Async buttons.** `Button status="loading" | "success" | "error"`: the width holds, focus stays (aria-disabled), success draws a check, error shakes once, and each change is announced. `SplitButton` keeps focus while loading.
  - **Forms.** New `ErrorSummary` pattern + `useFormErrors()` hook (focus moves to the summary; links focus the field).
  - **Undo over confirm.** `toast.undoable(title, { onUndo, onCommit })` commits exactly once when the toast closes without Undo.
  - **i18n and RTL.** New `NexubProvider` (`locale`, `dir`, `messages`) with Radix direction support; every built-in English string is a translatable message, and Intl formatting follows the provider locale. Components use logical properties throughout, directional icons mirror, and the Switch thumb and toasts follow the reading direction.
  - **Touch targets.** Button, IconButton, Checkbox, Radio and Switch get an invisible 44×44 hit area on touch screens.
  - **Optics.** Tables, pagination and stat values use tabular figures.

- c867e37: Wave 4 — AI surface kit (ENHANCEMENTS_PLAN.md).

  - `PromptInput`: an auto-growing composer with attachment and action slots; Enter sends, Shift+Enter adds a line, IME-safe; Send becomes Stop while streaming (Escape stops too); solid or glass.
  - `ThinkingIndicator`: a softly morphing shape with a shimmering label; `role="status"`; static under reduced motion.
  - `StreamingText`: new text fades in as it arrives with a caret while streaming; `aria-busy` instead of a chatty live region.
  - `MessageBubble` + `MessageActions`: user / assistant / system messages as labelled articles; copy (with a drawn check), thumbs up/down, regenerate; actions appear on hover or focus on pointer devices and stay visible on touch.
  - `Citation`, `SourceChip`, `SourceList`: numbered source markers with a hover-card preview, and a source row; only http/https links are rendered (`safeUrl`).
  - Patterns `Conversation`: a stick-to-bottom message list with a "Jump to latest" button and a composer slot.
  - 18 new translatable messages in `NexubProvider` for the AI surfaces.

### Patch Changes

- @nexub/icons@1.6.0

## 1.5.1

### Patch Changes

- 5aaeb38: `TextGradient`: render the brand gradient. The class compiled to `background-color`, so the gradient was dropped and the clipped text was invisible.
  - @nexub/icons@1.5.1

## 1.5.0

### Minor Changes

- ffb9dec: New components (design refresh Phase 5).
  - **`SplitButton`**: a primary action plus a chevron menu of related actions, as one connected control. Takes the Button variants, sizes and tones; `menu` holds `DropdownMenu.Item`s; `menuLabel` names the toggle.
  - **`ButtonGroup attached`** now renders as a connected group: capsule outer ends, 6px inner corners and 2px seams. Each segment keeps its own state layer and focus ring.
  - **`Toolbar.Root floating`**: a glass-capsule floating toolbar, with `placement="bottom"` to pin it to the bottom centre. Toolbar is also restyled onto the refresh (capsule state-layer items, secondary-container toggles).
  - **`NavigationRail`** (`Root`, `Item`): navigation for medium widths, with icons over labels and an active pill; `asChild` accepts router links.
  - **`Amount`**: money via `Intl.NumberFormat`, with tabular numerals, the currency's minor unit and a true minus sign. `size="display"` is a hero figure with a quieter symbol and minor units; `tone="auto"` colours gains and losses.
  - **`MoneyInput`**: an amount field with the currency symbol leading. It parses the locale's separators as you type (`onValueChange(number | null)`, rounded to the minor unit) and groups the value on blur.
  - **`ListDetail`** (patterns): the list-detail layout using a container query. At 720px+ of its own width the panes sit side by side; narrower, one pane shows at a time, with `showDetail` / `onBack`.

### Patch Changes

- @nexub/icons@1.5.0

## 1.4.0

### Minor Changes

- 6b51c55: Calm Depth core controls (design refresh Phase 2). Props and variant names are unchanged; the look moves onto the Phase 1 foundations.
  - **Button / IconButton**: capsule shape, the control-size ladder (md is now 40px; `data-density="compact"` shrinks it), role colours, and a state layer plus press spring instead of hover colour swaps. New variant names `filled`, `tonal`, `outlined`, `text`; `primary`, `secondary`, `subtle`, `outline` and `ghost` remain as aliases. Explicit disabled styling replaces 50% opacity.
  - **Input / Textarea / Select / Combobox**: 12px field shape, 16px text from md up, and a 2px primary border on focus instead of a halo ring. `invalid` uses the error role.
  - **Checkbox / Radio / Switch**: 2px outline borders (≥3:1), primary when on. Switch has new proportions and the thumb slides on a spring.
  - **Badge / Chip / Toggle**: role pairs (container / on-container), WCAG AA by construction.
  - **SegmentedControl / Tabs**: one indicator that slides to the selected item on a spring. Tabs now use a primary underline.
  - **Slider**: thin track, solid primary knob, and a state-layer halo.
  - Focus is the single global ring for every control. `cn` now understands the token scales (`text-label-lg`, `rounded-shape-*`, `h-control-*`, `shadow-elevation-*`).

- 8ee088d: Calm Depth surfaces & overlays (design refresh Phase 4). Props are unchanged.
  - **New role `--color-surface-elevated`** for floating layers: white in light, lighter than the page in dark. `--color-bg-raised` and `--color-surface-raised` now alias it; before, they were darker than the page in dark mode.
  - **Overlays** (Dialog, AlertDialog, CommandPalette, Drawer): 24px shape, the elevated surface, elevation 3, a 40% scrim, and spring enter/exit. AlertDialog's Action and Cancel are now real `Button` styles (destructive / outlined).
  - **Floating surfaces** (Popover, HoverCard, DropdownMenu, ContextMenu, Menubar, Select, NavigationMenu): 16px shape, elevation 2, and menu items with a concentric 10px radius, an on-surface state layer and explicit disabled text.
  - **Tooltip**: inverse surface on its own z-tier (`--z-tooltip`), so it no longer sits on the popover tier, and it now flips correctly in dark mode.
  - **Toast / Toaster**: an inverse-surface snackbar with an `inverse-primary` action.
  - **Card**: the elevated surface plus a soft alpha hairline. Shadows only for `surface` and `interactive`; `interactive` uses the state layer and a spring lift.
  - **Navigation**: TopNav and NavigationMenu items are capsules with state layers. The Sidebar is a tonal panel without a divider, and its active item is a secondary-container pill instead of a solid brand fill.
  - **AppHeader**: a glass header's account menu offers the glass intensity dial (Clear / Balanced / Tinted / Solid).

- 15c47b5: **`CommandPalette.Root`**: new props and a focus fix.
  - `scrollLock="class"` locks page scroll with the `nexub-scroll-lock` class instead of Radix's injected `<style>`, so the palette opens under `style-src 'self'`.
  - `shouldFilter={false}` for results that are already filtered (async search), and `label` for the dialog's accessible name (default "Command palette"; also silences Radix's missing-title warning).
  - Closing now returns focus to the element focused before it opened. Without a `Dialog.Trigger`, focus used to drop to `<body>`.
  - The dialog keeps a 1rem margin each side on phones.

- 14d2e1a: Glass 2.0 (design refresh Phase 3).
  - **Recipe**: the fill is the surface role at the dial's opacity (`color-mix`), so dark glass needs no separate values. `backdrop-filter` is `blur + saturate`, and the edge is a hairline with a top specular highlight and a bottom rim. Same `surface="glass"` API.
  - **Thickness** scales with size: buttons are thin (8px blur, elevation 1), bars and popovers regular (16px, elevation 2), dialogs and drawers thick (28px, elevation 3). Set `data-glass-thickness` to override.
  - **Intensity dial**: `ThemeProvider` gains `glass` / `setGlass` (`'clear' | 'balanced' | 'tinted' | 'off'`), persisted under `nexub-glass` and applied pre-paint by `ThemeScript`. It sets `data-glass` on `<html>`, and any ancestor can set it too.
  - **Variants**: `data-glass-tint="primary"` for the single emphasised action, and `data-glass-variant="clear"` over imagery only.
  - **Scroll edge**: `TopNav.Root` / `AppHeader` accept `scrollEdge="soft" | "hard"`. Soft dissolves content under the bar instead of showing a divider.
  - **Button `variant="glass"`** (thin glass).
  - **Fallbacks are solid** under `prefers-reduced-transparency`, `prefers-contrast: more` (plus a 2px outline), `forced-colors`, `data-glass="off"`, and in browsers without `backdrop-filter`.

### Patch Changes

- Updated dependencies [c0fe350]
  - @nexub/icons@1.4.0

## 1.3.0

### Minor Changes

- d907d10: **Strict CSP: `Sheet` / `Drawer` can lock scroll without an injected `<style>`.**
  - New `scrollLock` prop on `Sheet.Root` / `Drawer.Root`: `"style"` (default, unchanged) or `"class"`. With `"class"`, page scroll is locked by the `nexub-scroll-lock` class from `@nexub/themes/base` on `<html>` (keeping the scrollbar's space, so nothing shifts) instead of Radix's injected `<style>` tag, which `style-src 'self'` blocks. The sheet stays modal: focus trap, hidden background for screen readers, Escape and outside-click still work.
  - `SettingsLayout`'s phone menu uses `scrollLock="class"`, so it opens under a strict CSP with no console error and the page behind is locked.
  - `@nexub/themes/base` also ships Radix's scrollbar-hiding rule for `ScrollArea` and `Select` viewports, so they look right when a strict CSP blocks Radix's `<style>` tag.
  - New docs page, Getting Started → Strict CSP: which components are CSP-safe and how to use the others.
- d907d10: **`Sheet` / `Drawer` are fully typed without `vaul`.** The published types imported `vaul`, which isn't a dependency (it's bundled), so `Sheet.Root` and its props resolved to `any` in apps. They're now declared in `@nexub/react` itself (new `DrawerRootProps` export), so `onOpenChange={(open) => …}` infers `boolean` with no extra installs. Apps can drop their `(open: boolean)` annotations. The build now fails if a `.d.ts` file imports `vaul`.
- d907d10: **`Sidebar.Header` with a product logo and a status.** New `Sidebar.Header` takes the logo as children and an optional `status` (e.g. a "Live" `Badge`). They sit on one row when they fit; otherwise the status moves under the logo. When the sidebar is collapsed, the status is visually hidden but still announced.
  - `Logo` with `product` truncates the product name with an ellipsis when its container is too narrow, instead of overflowing.
  - `SettingsLayout`'s top bar lets a long product logo shrink and truncate next to the actions.
- fc5ca7d: Add `ThemeScript`: render it in `<head>` to apply the stored theme (and optionally the product brand) before first paint, so server-rendered apps no longer flash the wrong theme. Takes a `nonce` for pages with a strict Content-Security-Policy.

### Patch Changes

- @nexub/icons@1.3.0

## 1.2.0

### Minor Changes

- d296fe3: **Branding: the official Nexub mark in `Logo`.**
  - `NexubMark` (`@nexub/icons`) now draws the official Nexub mark (the purple-blue ribbon), taken from the master SVG without redrawing. It replaces the placeholder "B". New `variant` prop: `"mono"` (default, `currentColor`, as before) or `"color"`. Each instance gets its own gradient ids, so several marks on one page don't clash.
  - `Logo` gets `mark="color" | "mono"` (default `"color"`) and `product?: string`. With `product`, it renders the mark, "nexub", a subtle separator and the product name in muted text at the wordmark's size, e.g. `<Logo product="Command Hub" />`. The accessible name becomes "Nexub Command Hub".
  - `Logo` `variant="icon"` is the new name for the mark-only variant. `variant="mark"` still works. `Logo` now has `role="img"`, so its name is announced.
  - The mark is sized by height at its real 78:56 ratio (it used to sit in a square box).
  - `@nexub/tokens`: 47 new brand tokens, `--color-brand-mark-1` … `--color-brand-mark-47` (Tailwind `brand-mark-*`), holding the mark's gradient colours. `Logo` and `NexubMark` contain no hex values.

- d296fe3: **CSP: `@nexub/react` no longer injects a `<style>` tag on load.** The Drawer library (vaul) added one as soon as `@nexub/react` was imported, even with no Drawer on the page, which strict Content-Security-Policy pages block. vaul is now bundled into `@nexub/react` with that call removed, and its styles ship in `@nexub/themes/base` instead. Apps that import `@nexub/themes/base` (all of them) need no change, and a strict CSP no longer needs a hash for that style. The build fails if vaul's styles and `base.css` drift apart. `vaul` moves from dependencies to devDependencies.
- d296fe3: **Sheet / Drawer fixes.**
  - Left and right panels no longer scroll horizontally. vaul's over-drag strip (a `::after` 200% wide, past the panel edge) made the panel scrollable sideways once it scrolled at all. Side panels now clip x, which also lets long content scroll vertically with no extra classes. Apps can drop their `overflow-x-hidden` workaround.
  - `Sheet.Overlay` / `Drawer.Overlay` now has default styling (full-screen scrim). It used to render unstyled.
  - New `--color-overlay` token in `@nexub/themes/base` (`rgb(0 0 0 / 0.5)`). `Dialog`, `AlertDialog` and `CommandPalette` overlays use it instead of a hard-coded `bg-black/50`, with no visual change.

- d296fe3: **Tabs: inactive panels stay hidden whatever display class they get.** A `Tabs.Content` with `className="flex"` (or `grid`, `md:flex`, …) used to show while inactive, because the class beat the `hidden` attribute. Inactive panels now get `display: none !important`. Apps can drop their `data-[state=inactive]:hidden` workaround.

### Patch Changes

- Updated dependencies [d296fe3]
- Updated dependencies [d296fe3]
- Updated dependencies [d296fe3]
  - @nexub/icons@1.2.0

## 1.1.0

### Minor Changes

- 50236f4: ESM-only packages, working tree-shaking, and RSC-safe builds.
  - **Breaking:** `@nexub/react`, `@nexub/patterns` and `@nexub/icons` ship ESM only (CJS builds removed). `@nexub/tokens` exports gain a `default` condition, so `require('@nexub/tokens/tailwind')` now works on Node ≥20.19.
  - `@nexub/react` and `@nexub/patterns` are built per component and every output file starts with `'use client'`, so they import cleanly from Next.js Server Components. A single-component import drops from ~130 KB gz to ~6–9 KB gz.
  - `@nexub/icons`: unused icons are now tree-shaken (one icon ≈1 KB gz, was ≈10 KB).
  - The Tailwind preset now registers `tailwindcss-animate`, so component enter/exit animations actually render. `tailwindcss` is an optional peer of `@nexub/tokens`.
  - `@nexub/themes`: dark mode is no longer forced when `data-theme` is absent; with no attribute the OS preference decides.
  - **Breaking:** `ThemeProvider` drops the `attribute` prop (`class` mode never matched the theme CSS). `system` mode now removes `data-theme` instead of setting it, and the provider no longer causes hydration mismatches. `useMediaQuery` starts `false` on first render.

- 0a71d8d: Accessibility and stability fixes.
  - **Contrast (WCAG AA):** new `--color-fill-*` tokens (fixed shades, white text ≥ 4.5:1 in light and dark). Button, IconButton, Badge (solid), Checkbox, Pagination, Sidebar, DatePicker, FilterChip, AlertDialog and StepIndicator use them. Primary is now brand-600, which is visibly a little deeper. `--color-text-{info,success,warning,danger}` now alias the `-strong` shades, placeholder text uses `text-muted`, and icon tones follow the text tones.
  - **Focus ring:** `--shadow-focus` follows `--color-ring-*`, so it's correct in dark mode and brand themes.
  - **Slider:** thumbs no longer remount (and lose focus) on every value change. New `thumbLabels` prop; `aria-label` now names the thumb.
  - **Rating:** radio-group keyboard support (one tab stop, arrows, Home/End).
  - **Motion:** exits always complete, even when `transitionend` never fires (e.g. `duration="instant"`). Bubbled child events are ignored.
  - **Toaster** renders `action`. The close button stays visible on touch devices.
  - **Autocomplete** shows the selected label (not the id), filters by label, and renders a real "Loading…".
  - **NumberInput:** steppers respect bounds when `disabled={false}`.
  - **TopNav:** the menu scrolls instead of disappearing below `md`; `<nav aria-label="Main">`; `Item` supports `asChild`.
  - **Breaking:** **Sidebar:** the root is now `<nav aria-label="Sidebar">` (was `<aside>`); `Item` supports `asChild`, keeps an accessible name and tooltip when collapsed.
  - **Link:** new-tab links always get `noopener noreferrer` (merged with the caller's `rel`); supports `asChild`.
  - `@nexub/tokens`: brand-primary-800 is now `#1e40af` (was a copy of 900).

- 7d8ed02: Lighter packages and cleaner dependencies.
  - `@nexub/icons`: add `Camera` and `Layers`. Drop the unused `@radix-ui/react-slot` dependency.
  - **Breaking:** `@nexub/tokens`: remove the empty `./css/light` and `./css/dark` stub exports; use `@nexub/themes/light` and `/dark`. Stop shipping source maps that pointed at unpublished `src/`.
  - **Breaking:** `@nexub/react`: `@nexub/tokens` moves from a dependency to a peer dependency (install it alongside). It was only used for CSS variables and the Tailwind preset, never imported from JS.

- aa2eaa9: - `DatePicker` and `DateRangePicker` accept `id` and `aria-label`, so the field can be labelled (the selected value is appended to the accessible name). Previously the trigger's name was only the value or placeholder.
  - `FormField.Root` forwards its ref. `Autocomplete` and `Toaster` get a `displayName`.
  - Removed unused imports in `Dialog`, `Drawer` and `Heading`.
  - **Deprecated** (still exported, removed in 1.0): `StatusPill` and `Tag` (use `Badge`), `Banner` and `Callout` (use `Alert`). Editors show a strike-through; the docs mark them deprecated.
  - `Banner` now uses `role="status"` instead of `role="banner"`, which is the page-header landmark.
  - **Input borders meet WCAG 1.4.11:** new `--color-border-input` token (light `#848e9f`, ≥ 3:1 on every light surface; dark `#64748b`, ≥ 3:1). It's used for the boundaries of Input, Textarea, Select, DatePicker, DateRangePicker, Checkbox, Radio and the FileUpload drop zone, which are visibly darker. `--color-border-default` (cards, dividers, popovers) is unchanged.

### Patch Changes

- Updated dependencies [50236f4]
- Updated dependencies [0a71d8d]
- Updated dependencies [7d8ed02]
  - @nexub/icons@1.1.0

## 1.0.0

### Minor Changes

- 099ed36: Add the Liquid Glass material layer.
  - `@nexub/themes/glass` — a translucent material, orthogonal to light/dark, with a backdrop blur, hairline border, specular highlight, and a solid fallback under `prefers-reduced-transparency` / `prefers-contrast`.
  - `surface="glass"` on Card, Dialog, Popover, Drawer, and TopNav opts a surface into the material (defaults to `solid`, so existing usage is unchanged).
  - Fix: the `tone` prop now actually paints on Button, HelperText, and Label (previously a no-op).

### Patch Changes

- @nexub/tokens@1.0.0
- @nexub/icons@1.0.0

## 0.0.2

### Patch Changes

- Focus ring & navigation performance fixes

  **@nexub/react**
  - **Input** — replace `border-transparent` focus trick with `border-color` shift + `color-mix()`-based semi-transparent ring halo; eliminates double-ring artifact on all field components
  - **Textarea** — same semi-transparent ring pattern; invalid state ring now also uses `color-mix()` for consistent look
  - **Select** — same ring fix on Trigger; invalid state colour updated to match
  - **NumberInput** — inner `<input>` now strips all focus indicators (`border-0 shadow-none ring-0 focus:ring-0 focus-visible:ring-0`) so the wrapper's `focus-within` ring is the only visible outline
  - **Heading** — move tone colour from dynamic Tailwind class (`` `text-[var(--color-text-${tone})]` ``) to inline `style` prop; fixes Turbopack CSS parse error caused by template literals being emitted literally into generated CSS

- 94f96f7: Performance & stability fixes
  - **Toast SSR guard** — store is now client-only on `globalThis`; server-side module evaluations receive a fresh local object so toast state never leaks across concurrent SSR requests
  - **Collapse RAF cleanup** — `requestAnimationFrame` IDs are now stored and cancelled in the `useEffect` cleanup, preventing state updates on unmounted components (memory leak)
  - **FileUpload context memo** — context value is wrapped in `useMemo` so consumers only re-render when a tracked value actually changes, not on every parent render
  - **useMergedRefs stable callback** — replaced the spread-array dependency (new reference every call, defeating `useCallback`) with a `useRef` of refs pattern; the returned function is now truly stable
  - **Motion willChange hints** — `Fade`, `Slide`, and `Scale` now set `willChange: 'opacity'` / `willChange: 'opacity, transform'` so browsers promote these elements to their own compositor layer, eliminating repaint jank on lower-end devices
  - **@types/react devDep** — aligned to `^19.0.0` to match the root pnpm override
