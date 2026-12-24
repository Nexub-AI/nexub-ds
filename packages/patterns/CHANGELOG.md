# @nexub/patterns

## 13.3.0

### Minor Changes

- 7b1032a: `AppLauncher` takes `columns` (3, the default, or 4) and a `footer` under the apps.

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
- Updated dependencies [f1bbbc5]
- Updated dependencies [1761679]
  - @nexub/tokens@13.0.0
  - @nexub/react@13.0.0
  - @nexub/icons@13.0.0

## 12.10.2

## 12.10.1

## 12.10.0

### Minor Changes

- e4d2e72: 12.10 prop types.

  - **`@nexub/react`**: `SelectRootProps`, `SelectTriggerProps`, `SelectContentProps`, `SelectItemProps`, `TooltipProps`, `DialogRootProps`, `AlertDialogRootProps`, `AlertDialogContentProps`, `TabsListProps`, `RadioGroupRootProps`, `ComboboxInputProps`, `ComboboxListProps`, `DropdownMenuIndicatorProps`, `ContextMenuContentProps`, `MenubarContentProps` and `StepperStatus` are now exported from the package root (and from `@nexub/react/<Component>`), so wrappers can type their props without `React.ComponentProps<typeof …>`.
  - **`@nexub/patterns`**: `ContentBoundaryProps` (`errorFallback` and `onError`, which `PageFrame` takes) is now exported from the package root.

## 12.9.0

## 12.8.0

### Minor Changes

- eb4c186: Smaller published JavaScript, with no change to any export, type or behaviour:

  - `@nexub/react`, `@nexub/patterns`, `@nexub/marketing`, `@nexub/diagram`, `@nexub/core`, `@nexub/icons` and `@nexub/tokens` ship their JavaScript minified, with a source map beside every file (`.js.map`, which includes the source). Stack traces and debuggers show the original TypeScript. Gzipped, the `@nexub/react` main entry is 18% smaller, `@nexub/patterns` 19%, `@nexub/diagram` 25%, `@nexub/core` 14% and `@nexub/tokens/seed` 54%.
  - Nothing else changes: the same files and entry points (one module per component, so tree-shaking works as before), `'use client'` where it was, the `/* @__PURE__ */` annotations written in the source (every icon, the phone country table), property names, function and component names, and the type declarations.
  - `@nexub/tokens/css/rem` (empty since 3.0) keeps a one-line comment instead of two.

## 12.7.0

## 12.6.0

## 12.5.0

## 12.4.0

## 12.3.0

## 12.2.0

### Minor Changes

- f275efa: Conversation: new `DateSeparator` shows "Today", "Yesterday" or a medium date ("25 Nov 2026") between messages, in the provider's locale.
  Conversation: when messages arrive while you're scrolled up, "Jump to latest" becomes "Jump to newest" and "New messages" is announced once per batch.
  Conversation: new `thinking` slot at the end of the list for a `ThinkingIndicator`, announced politely and never moving the scroll.
  Conversation: the scroller itself is now `relative`, so MessageBubble's screen-reader labels stay inside it (no more `[&>div>div:first-child]:relative` workaround).
  Core messages: new `jumpToNewest`, `newMessages` and `yesterday` strings (DateSeparator also uses the existing `today`).

## 12.1.0

### Minor Changes

- b3bc381: 12.1 Performance: load only the CSS your components use (opt-in). Guide: `/getting-started/css-size`.

  - **`@nexub/themes/base-lean` and `/core-lean`:** `base` and `core` without the CSS of particular components (drawer, charts, Aurora, Celebrate, dialog surfaces, sheet, reorder and 16 more). Each of those is now `@nexub/themes/parts/<name>.css`. `base` and `core` still load every part, in a new order: global rules first, then the parts. Nothing else changes for apps that keep them.
  - **`nexub-usage --css <file>`** (`@nexub/tokens`): writes the parts and the `@source` lines for the components an app imports from `@nexub/react`, `@nexub/patterns` and `@nexub/marketing`, following each one to the files it uses. `--check` fails CI when the file is stale.
  - **`nexub-usage --prune <css> --js <code>`:** after the build, removes the Nexub custom properties that no stylesheet or script names. Only Nexub's own properties, never the app's.
  - **`dist/css-manifest.json`** in `@nexub/react`, `@nexub/patterns` and `@nexub/marketing` (exported as `./css-manifest.json`): what `--css` reads.
  - A typical page (15 components) goes from 43.5 kB to 21.2 kB gzip. CI checks it stays under 21.9 kB (`pnpm check:css-page`).

## 12.0.0

### Major Changes

- 286e99b: 12.0, the clean break (RFC 12.0). Guide: `/getting-started/migrating-to-12`. `npx nexub-migrate --rules changes-in-12` rewrites what it can and reports the rest.

  - **Breaking: one `nexub` cascade layer.** `@nexub/react/styles.css`, `@nexub/patterns/styles.css`, `@nexub/marketing/styles.css`, `@nexub/diagram/styles.css` and `@nexub/diagram/theme.css` put every style under `nexub` (`nexub.theme`, `nexub.base`, `nexub.components`, `nexub.utilities`) instead of Tailwind's own layer names. Name it in your CSS so the import order stops mattering: `@layer theme, base, nexub, components, utilities;` in a Tailwind v4 app, `@layer nexub;` first without Tailwind. `@nexub/react/styles.nexub-layer.css`, the 11.9 opt-in name, is now the same file and stays in 12.x.
  - **Deprecated: the Tailwind v3 compatibility defaults** in `@nexub/react/styles.css` (bare `border` colour, placeholder colour). Kept in 12.x, removed in 13.0. Set the ones you rely on in your own `base` layer.
  - **27 components promoted to stable**, each used in production by at least two products: ActionBar, BarChart, CheckboxCard, DateTimePicker, DonutChart, EventCalendar, Funnel, Gauge, Heatmap, Kanban, KpiTile, LineChart, MessageBubble, MoneyInput, MultiSelect, PromptInput, RadioCard, SavedViews, Sortable, SplitButton, Stepper, ThinkingIndicator, TimePicker, TreeView, and the ErrorSummary, Conversation and ListDetail patterns. No API change.
  - **Breaking: `Stepper current={-1}` removed** (deprecated in 11.4). Give the steps `status: 'complete'`. A negative `current` throws in development and counts as `0` in production.

### Patch Changes

- Updated dependencies [286e99b]
  - @nexub/react@12.0.0
  - @nexub/tokens@12.0.0
  - @nexub/icons@12.0.0

## 11.9.0

### Patch Changes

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

## 11.8.0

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

## 11.6.0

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

## 11.4.0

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

## 11.2.0

## 11.1.0

## 11.0.0

### Major Changes

- 40b2b2f: 11.0 Better defaults and one source for the product accent. The first major by RFC (`RFC_11.0.md`): two breaking changes, both announced in 10.x. Run `npx nexub-migrate --rules changes-in-11` (add `--write` to apply the import rewrites, `--check` in CI), then read "Migrating to 11.0" in the docs.

  - **Breaking:** the four hand-written product theme files are removed: `@nexub/themes/leap`, `/bookub`, `/payub` and `/founderub` (deprecated in 10.3). Import `@nexub/themes/products` instead: the generated map sets the same `[data-product]` accent for these four and for every other app. `@nexub/react/styles.css` now imports the map, so apps that only import that stylesheet change nothing. `data-product`, `ThemeProvider product` and the accent tokens are unchanged. The codemod rewrites the imports (JS and CSS).
  - **Breaking:** the default of `sheet` changes from `false` to `'auto'`: a bottom sheet below 48rem (768px), the usual popover above. On `Select.Content`, `MultiSelect`, `Autocomplete`, `DatePicker`, `DateRangePicker`, `DateTimePicker`, `DropdownMenu.Content`, `ContextMenu.Content`, `Menubar.Content`, `Popover.Content`, `SplitButton`, `SavedViews`, `Breadcrumb.Trail`, `AlertDialog.Content` and `CommandPalette` (@nexub/react), and `NotificationCenter`, `AppLauncher` and `AppHeader` (@nexub/patterns). Components built on them follow (the country list of `PhoneInput`, the filters of `DataTable` and `FilterBuilder`). Pass `sheet={false}` to keep a popover on small screens. `Dialog.Content` is unchanged (`sheet` stays off by default). The codemod reports every overlay without a `sheet` prop and rewrites none.
  - **Postponed to the major after 11:** removing sizes outside the shared scale and aligning the web and native variant names. Neither was deprecated in 10.x; they will be deprecated in an 11.x minor with a codemod first. No native API changes: `@nexub/react-native` stays alpha.
  - **Docs:** a generated playground on 126 component pages and a States section on 80, a searchable token explorer at /foundations/tokens, breadcrumbs, previous and next links, an "On this page" sheet on phones, search that remembers recent items, and a landing page that shows the 23 page templates. Native components stay alpha.

### Patch Changes

- Updated dependencies [40b2b2f]
  - @nexub/react@11.0.0
  - @nexub/tokens@11.0.0
  - @nexub/icons@11.0.0

## 10.9.0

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

## 10.7.0

### Minor Changes

- 9d9c9eb: 10.7 Charts, calendar and tables.

  - **Interactive charts** (opt-in; default charts stay server-rendered): `interactive` on BarChart, LineChart (and `area`), DonutChart, Heatmap, Funnel and Sparkline adds a crosshair that snaps to the nearest point, a tooltip that stays inside the plot, tap on touch, and keyboard navigation (arrows, Home, End, Escape) with the focused point announced. `onPointClick` reports the point. `legend="toggle"` on BarChart and LineChart turns the legend into show/hide buttons (`hiddenSeries`, `defaultHiddenSeries`, `onHiddenSeriesChange`).
  - **EventCalendar**: `day` view with an hour grid and a now line, and `agenda` view as a list grouped by day. `views` picks what the switcher offers (default unchanged); `now` makes it deterministic.
  - **Table**: `stickyHeader` with `maxHeight`, `density`, `striped` on `Table.Root`.
  - **DataTable**: a footer row from each column's `footer` (sums follow the filtered rows), and per-column filters (`meta.filter: 'text' | 'select' | 'number-range'`, `columnFilters`, `defaultColumnFilters`, `onColumnFiltersChange`, `manualFiltering`). The filter popover loads only when used.
  - **`Truncate`**: clips text to one or more lines and shows a tooltip only when the text is really cut.
  - **New (#306)**: `DescriptionList` (label and value rows on `<dl>`, inline or stacked, 1 to 3 columns, emphasis for totals), `ComparisonBar` (two values on one split bar with a text alternative) and the `StatusSteps` pattern (a read-only progress list with done, current, upcoming and problem steps).

## 10.6.0

### Minor Changes

- 710752b: 10.6 Phone-first overlays: pickers and menus can open as a bottom sheet on a phone, and layouts follow their container.

  - **`sheet`** (`true` or `"auto"`, off by default until 11.0) on Select, MultiSelect, Autocomplete, DatePicker, DateRangePicker, DateTimePicker, DropdownMenu, ContextMenu, Menubar, Popover, SplitButton, SavedViews, the Breadcrumb overflow menu, AlertDialog and CommandPalette, and on NotificationCenter, AppLauncher and the AppHeader menus. `"auto"` is a bottom sheet below 768px and the usual popover above; it is done in CSS, so there is no flash after hydration.
  - **Poppers stay on screen**: every popper keeps 8px from the viewport edge and scrolls inside the space it has instead of running off it.
  - **AlertDialog** keeps a 1rem gutter on narrow screens and scrolls when it is taller than the screen. Dialog sheets use `dvh` and respect the bottom safe area.
  - **Sidebar** `collapseBelow="sm" | "md" | "lg"` collapses to the icon rail on its own, and collapsed items show a real tooltip. **AppShell** gains an opt-in mobile drawer: `AppShell.Sidebar drawerBelow` plus `AppShell.NavTrigger`.
  - **Container queries**: PageHeader, RadioCard groups, PageFrame, DashboardPage, TransactionDetailPage, SettingsSection, WelcomeBanner and FilterBar now respond to the width of their container, not the viewport.
  - NavigationMenu wraps at 320px. The reflow exception list is empty.

## 10.5.1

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

## 10.2.0

## 10.1.0

## 10.0.0

## 9.9.1

## 9.9.0

## 9.8.0

## 9.7.0

## 9.6.0

## 9.5.0

## 9.4.0

## 9.3.0

## 9.2.0

## 9.1.0

## 9.0.0

## 8.9.0

## 8.8.0

## 8.7.0

## 8.6.0

## 8.5.0

## 8.4.0

## 8.3.0

## 8.2.0

## 8.1.0

## 8.0.0

## 7.9.0

## 7.8.0

## 7.7.0

### Minor Changes

- fc7b955: 7.7: reorder and data at scale.

  - `Sortable` and `Kanban` drag with Pointer Events (mouse, pen and touch) instead of native drag-and-drop: a drop line, items settle on the spatial spring, edge auto-scroll, and Escape or a cancelled pointer puts the item back. Alt+Arrow keyboard moves are unchanged. `DataTable` row reorder now drags from the grip only.
  - `DataTable` rows are memoised, so selecting a row or re-rendering with equal data no longer redraws every row. Cell renderers should depend only on their row and `columns`; if a renderer reads other state, include it in the `columns` memo.
  - `DataTable`: controlled and server-side sort and pagination: `sort` / `onSortChange` / `manualSort`, `page` / `pageSize` / `onPageChange` / `manualPagination` / `rowCount`.
  - The DataTable "View" menu loads only when `viewOptions` is used.
  - `FilterBuilder` renders its rule tree from a deferred value and keeps every keystroke; `FilterBar` documents the `useDeferredValue` recipe for big lists.
  - New perf tripwire (`pnpm --filter @nexub/react test:perf`, also part of the visual CI job): filtering 1,000 DataTable rows, typing in a 1,000-option Combobox and moving a Kanban card must stay under 200 ms per interaction with no long task over 100 ms.

## 7.6.0

## 7.5.0

## 7.4.0

## 7.3.0

## 7.2.0

### Minor Changes

- 1bfe041: 7.2: secure by default.

  - **New** `safeHref` and `safeSrc` (also `@nexub/react/safeHref`). Every consumer-supplied link and image URL now goes through them: `Breadcrumb`, `MediaCard`, `CardLink`, `Avatar`, and the navs/links in `AppHeader`, `NotificationItem`, `NotificationCenter`, `SettingsPage`, `SettingsLayout`, `PlanCard`, `AppLauncher`, `MarketingNav`, `MarketingFooter`. `javascript:`, `vbscript:`, `data:` and `file:` links are dropped; images allow relative, http(s), `blob:` and `data:image/*`. `safeHref(url, { strict: true })` allows only web, mailto, tel and sms; it becomes the default in 8.0.
  - **New** `NexubProvider` `nonce`: hands your CSP nonce to the `<style>` tags Radix overlays inject, so every overlay works under `style-src-elem 'nonce-…'`.
  - **New** `scrollLock="class"` on `Dialog.Root` and `AlertDialog.Root` (already on Sheet/Drawer and CommandPalette): no `<style>` at all. It becomes the default in 8.0.
  - **New** `FileUpload.Root` `validate(file)`: return a message to reject a file (reason `'custom'`).
  - `PasswordInput`: the reveal button keeps one name ("Show password") and reports its state with `aria-pressed` and `aria-controls`. The `hidePassword` message is deprecated (removed in 9.0).
  - `ThemeScript`: a stored product brand is applied only when it's a known product.

## 7.1.0

## 7.0.1

## 7.0.0

### Minor Changes

- d13580c: 7.0: consolidate.

  - **Breaking:** `StepIndicator` is removed from @nexub/patterns. Use `<Stepper orientation="vertical" current={…}>` from @nexub/react (`currentStep` becomes `current`; `steps` works as is).
  - **Breaking:** Autocomplete's `mode` prop and its inline layout are removed. The popover (the default since 6.0) is the only layout; for an always-open list, use the Combobox parts.
  - **`nexub-migrate`**: `removed-in-7` now reports any Autocomplete `mode`; `keep-5-defaults` no longer pins `mode="inline"`.
  - See Getting Started → Migrating to 7.0.

## 6.9.0

### Minor Changes

- 88329d9: 7.0 release candidate.

  - **Deprecated, removed in 7.0**: `StepIndicator` (@nexub/patterns), use `<Stepper orientation="vertical" current={…}>` from @nexub/react; and Autocomplete's `mode="inline"` (and so `mode`), the popover stays.
  - **`Stepper`**: a step's `id` is optional (the label is the key), so a StepIndicator `steps` array works as is.
  - **`nexub-migrate`**: new default rule `removed-in-7` reports `<StepIndicator>` and `<Autocomplete mode="inline">`.
  - Docs: Migrating to 7.0.

## 6.8.0

## 6.7.0

## 6.6.0

### Minor Changes

- 46bd41c: Inbox, export and zoom.

  - **`NotificationCenter`** (new, beta, patterns): a bell with an unread count ("Notifications, 3 unread") that opens the notification list in a popover, with "Mark all as read", dismiss and an empty state. Your app owns the notifications.
  - **`NotificationItem`**: `href` or `onSelect` makes the whole item a link or a button (the dismiss button stays separate).
  - **`toCSV(rows, columns)`** (new): CSV text per RFC 4180 with CRLF line ends. Cells that start like a spreadsheet formula (`=`, `+`, `-`, `@`) get a leading `'`, so exports can't run formulas.
  - **`ChartZoom`** (new, beta): zoom any chart to part of its range with a two-thumb slider and a reset button. Only the wrapper is a client component; charts stay server-rendered.
  - New messages: `notificationCenter`, `unreadNotifications`, `markAllRead`, `noNotifications`, `zoomStart`, `zoomEnd`, `resetZoom`.

## 6.5.0

## 6.4.0

## 6.3.0

## 6.2.0

## 6.1.0

## 6.0.0

### Minor Changes

- 5e4fa46: 6.0: enterprise defaults. Three opt-ins from 5.x are now on by default. No component is removed and no prop is renamed. See Migrating to 6.0, and run `npx nexub-migrate src --rules keep-5-defaults --write` to keep 5.x behaviour.

  - **Autocomplete** opens its list in a popover anchored to the field (`mode` defaults to `'popover'`). Set `mode="inline"` for the 5.x inline list.
  - **DataTable / DataTableVirtual** with `enableRowSelection` show the checkbox column, with select-page and "Select all N" (`selectionColumn` defaults to `true`). Set `selectionColumn={false}` if you render your own checkboxes.
  - **FilterBar** names its search field from `searchPlaceholder` (without a trailing "…") when `searchLabel` isn't set, instead of the generic "Search".

## 5.9.0

### Minor Changes

- c11f400: 6.0 release candidate. Feature freeze: 5.9 adds no components; it prepares the three default changes in 6.0.

  - **Migrating to 6.0** (docs): what changes and what to do. Autocomplete opens in a popover by default, DataTable with `enableRowSelection` shows the checkbox column by default, and FilterBar names its search field from `searchPlaceholder` when `searchLabel` isn't set.
  - **`nexub-migrate --rules keep-5-defaults`**: an opt-in rule that keeps 5.x behaviour by adding `mode="inline"` and `selectionColumn={false}` where 6.0 would change it. Tags with a prop spread are reported, not changed. It is not part of the default run.
  - Prop docs for `Autocomplete mode` and `FilterBar searchLabel` now state their 6.0 defaults.

## 5.8.0

## 5.7.0

## 5.6.0

## 5.5.0

### Minor Changes

- 04ff65b: Filters and views.

  - **`FilterBuilder`** (new, beta): builds AND/OR filter queries with nested groups (`maxDepth`, default 1). The output is plain JSON (`FilterGroup` / `FilterRule`), which your app runs. Field types `text`, `number`, `select` and `date` each get their own operators and value input. Helpers: `emptyFilter`, `countFilters`, `isFilterGroup`, `filterOperators`.
  - **`SavedViews`** (new, beta): a menu to switch, save (asks for a name), update and delete views. UI only: your app stores them.
  - **`DateRangePicker`**: `presets` (`true` gives Today, Last 7 days, Last 30 days, Month to date and Last month, or pass your own) and `timeZone`, shown under the calendar and used to count "today". `todayIn(zone)` is exported.
  - **`FilterBar`** (patterns): `activeCount` shows "N filters", and `onClearAll` adds a Clear all button.
  - Docs: removed DateRangePicker props that never existed (`numberOfMonths`, `error`).
  - New messages for presets, the filter builder, saved views and the filter bar. `filterOperators` is one object: overriding it replaces all its labels.

## 5.4.0

## 5.3.0

## 5.2.0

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

## 5.0.1

## 5.0.0

### Minor Changes

- 539443c: 5.0: Vivid by default, React 19.

  - **Vivid is the default expression.** `ThemeProvider` sets `data-expression="vivid"` on `<html>` when the app has not set one. Import `@nexub/themes/vivid` to see it. Keep the 4.x look with `data-expression="calm"` on `<html>` or `<ThemeProvider defaultExpression="calm">`. Calm stays fully supported.
  - **React 19 required.** `react` and `react-dom` peers are now `>=19 <20` in `@nexub/react`, `@nexub/patterns` and `@nexub/marketing`.
  - The 4.9 development warnings are removed. No component API changes. See /getting-started/migrating-to-5.

## 4.9.0

## 4.8.0

## 4.7.0

## 4.6.0

## 4.5.0

## 4.4.0

## 4.3.0

## 4.2.0

## 4.1.0

## 4.0.0

## 3.9.0

## 3.8.0

## 3.7.0

## 3.6.0

## 3.5.0

## 3.4.0

## 3.3.0

## 3.2.0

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

## 3.0.0

## 2.9.0

## 2.8.0

## 2.7.0

## 2.6.0

### Minor Changes

- 7f6d0ae: Prebuilt CSS: `import '@nexub/patterns/styles.css'` after `@nexub/react/styles.css` to use the patterns without Tailwind. It carries only the classes the patterns add (about 4 kB gzipped).

## 2.5.0

### Minor Changes

- 3363ede: Start of the 3.0 runway (2.5.0).

  - `Banner`, `Callout`, `Tag` and `StatusPill` now log a one-time `console.warn` in development naming their replacement (`Alert` or `Badge`) and the 3.0 removal, as GOVERNANCE.md requires before a removal. Production builds stay silent.
  - `NotificationItem` and `ActivityFeed` take their accessible labels from `NexubProvider` messages: new keys `unread`, `dismissNotification` and `activityFeed`. The English defaults are unchanged.

## 2.4.0

## 2.3.1

### Patch Changes

- c67c72a: Published with npm trusted publishing (OIDC) from the `Nexub-AI/nexub-ds` release workflow, so every version now carries npm provenance: you can check on npmjs.com that it was built from this repository's source. No code changes.

## 2.3.0

### Minor Changes

- 5771f93: `Sidebar.Footer` now sticks to the bottom of the sidebar (sidebar surface, top border) while the items scroll. `SettingsLayout` takes a new `navFooter` prop, pinned to the bottom of the section sidebar and the phone section menu, e.g. `navFooter="v1.2.0 · Updated 21 Oct 2026"`.

## 2.2.0

### Minor Changes

- 934f9a1: **Page templates, paired web and mobile.** `@nexub/patterns` adds full-page web twins of the native screens in `@nexub/react-native/patterns`, with the same data shapes (`Transaction`, `Quote`, `ReviewRow`, `ChatMessage`, `Plan`, `QuickAction`, `Insight`) so one data layer feeds both:

  - `DashboardPage` ↔ new native `HomeScreen`: balance with quick actions, key figures, recent activity and insights (Payub-style home; native adds pull-to-refresh).
  - `ActivityPage` ↔ `ActivityList`: grouped by day; Refresh and Load more stand in for pull-to-refresh and paging, `rowActions` for swipe actions.
  - `TransactionDetailPage` ↔ `TransactionDetail`, `SettingsPage` ↔ `SettingsScreen`, `SignInPage` ↔ `SignInScreen` (passkey autofill), `CheckoutPage` ↔ `AmountStep` + `ReviewStep` + `ResultScreen`, `ChatPage` ↔ `ChatScreen`, `PaywallPage` ↔ `PaywallScreen`.
  - Each renders a `<main>` landmark by default (`as="div"` inside an app shell), takes `messages` overrides on top of `NexubProvider` messages, and works from 360 px to desktop. `PageFrame` is the shared frame.

## 2.1.0

## 2.0.0

### Minor Changes

- 80df74b: `@nexub/brand`: a tile for every Nexub app (`app-icon-command-hub`, `-admin`, `-people`, `-payhub`, `-commerce`, `-contracts`, `-leap`, `-founder-hub`), and a white-glass `-light.svg` of every tile for light themes. `AppLauncher`: apps can carry a `group`; the menu then shows them in titled sections (in order of each group's first app), and the arrow keys move between sections. Also body-parser 2.4.0 (GHSA-27r3-jxmh-p828).

## 1.9.0

### Minor Changes

- 842ab9c: 1.9.0 — foundations (ENHANCEMENTS_PLAN.md release tracker).

  - **Brand theming from a seed colour.** `ThemeProvider seed="#e4572e"` (and `seedTarget="tertiary"` for a product brand) regenerates the accent roles at runtime with the same HCT tone table as the built-in themes, so contrast pairs stay AA in light, dark and every contrast level. The colour maths loads lazily, only when `seed` is set, and is applied through the CSSOM (strict-CSP safe). For SSR, `createSeedTheme()` / `createSeedThemeCss()` from the new `@nexub/tokens/seed` entry give the same values as data or CSS.
  - **Tailwind v4.** `@import "@nexub/tokens/tailwind.css"` after `@import "tailwindcss"` gives v4 apps the same utilities as the v3 preset (colour roles, shapes, elevation, type roles, spring timings, spacing), generated from the same token data and tested against Tailwind 4.3. The v3 preset is unchanged.

## 1.8.0

### Minor Changes

- 2e931b7: 1.8.0 — adoption (ENHANCEMENTS_PLAN.md release tracker).

  - **`npx nexub-migrate`** (ships in `@nexub/tokens`): moves app code onto current conventions — legacy colour names → roles, physical → logical (RTL) classes; reports tailwindcss-animate classes and dead `[var(--x)]/NN` opacity modifiers. Dry run by default, `--write` to apply, `--check` for CI.
  - **Upgrading guide** and an **example dashboard** in the docs, built only from public APIs.
  - **DataTable**: `DataTableColumn<T>` type export, column alignment (`meta.align`), `caption`/`captionHidden`, `aria-label` on the table itself, translatable pager; sort buttons no longer submit forms; translatable empty state (default text is now "No results found."). Note: the `ColumnMeta` augmentation adds an `align` field to TanStack's column meta.
  - **Table.Root** is keyboard-scrollable (named region) when it overflows. **Kbd** keeps shortcut order in RTL. **NumberTicker** no longer reverses digits in RTL.
  - **StatCard** `sentiment` (colour independent of the arrow); **PageHeader** `level`; **SplitButton** `status="loading"` disables the menu toggle.
  - **AppHeader** `position` (`fixed` default, `sticky`, `static`) and translatable strings via NexubProvider.

## 1.7.0

### Minor Changes

- 839c92c: 1.7.0 — hardening (ENHANCEMENTS_PLAN.md release tracker).

  - **Date pickers follow the reader.** `DatePicker` / `DateRangePicker` take a date-fns `locale` (or `NexubProvider dateLocale`) for month and weekday names, week start and the trigger format, follow `dir` (arrows and range bands flip in RTL), and their calendar labels are translatable messages.
  - **FileUpload** is a native `<label>` around the file input: one control with the visible text as its name (no nested buttons), keyboard and click open the picker natively, and file sizes format with `Intl` in the active locale.
  - **Accessibility fixes found by automated checks over every story:** a nameless `Avatar` is decorative (`aria-hidden`) instead of an unnamed image; `ScrollArea` viewports are keyboard-scrollable; `ActivityFeed` is a plain list (its `feed` role broke list semantics); the `NotificationItem` unread dot has an image role.
  - `Toast.Root` follows the finger when swiped, and toasts swipe toward the inline end in RTL.
  - Releases publish with npm trusted publishing only — no long-lived npm token.

## 1.6.0

### Minor Changes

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

## 1.5.1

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

## 1.4.0

### Minor Changes

- 15c47b5: **New pattern `AppHeader`**: the one top header every Nexub app shares. It is presentational; the app passes data and callbacks in.
  - Left to right: a `menu` slot (below `md`), the logo (`homeHref`, `onNavigate`), a centred search field (an icon below `md`) that opens a `CommandPalette`, the organization (`orgs`, `currentOrgId`, `onOrgChange`), a theme switch (`useTheme`, `showThemeSwitch`), the `AppLauncher` (`apps`) and an account menu (`user`, `accountHref`, `privacyHref`, `termsHref`, `onSignOut`, `accountMenuItems`).
  - Search takes static `searchItems` or an async `onSearch(query)` (debounced, with loading, empty and error states). Opens with ⌘K / Ctrl+K anywhere and "/" outside text fields.
  - Fixed to the top at the new `--app-header-height` variable (64px, in `@nexub/themes/base`) and followed by a spacer of that height, so pages, `AppShell.Body` and `SettingsLayout` start below it with no padding of their own.
  - `surface="glass"`; strict-CSP safe (class scroll lock, non-modal menus); fits at 375px, where the org switcher collapses to an icon.

  **`SettingsLayout`**: new `header` prop, `header={(menu) => <AppHeader menu={menu} … />}`, which replaces its top bar and hands the phone section-menu button to the AppHeader's menu slot. Its top bar and sticky sidebar now use `--app-header-height`.

- 8ee088d: Calm Depth surfaces & overlays (design refresh Phase 4). Props are unchanged.
  - **New role `--color-surface-elevated`** for floating layers: white in light, lighter than the page in dark. `--color-bg-raised` and `--color-surface-raised` now alias it; before, they were darker than the page in dark mode.
  - **Overlays** (Dialog, AlertDialog, CommandPalette, Drawer): 24px shape, the elevated surface, elevation 3, a 40% scrim, and spring enter/exit. AlertDialog's Action and Cancel are now real `Button` styles (destructive / outlined).
  - **Floating surfaces** (Popover, HoverCard, DropdownMenu, ContextMenu, Menubar, Select, NavigationMenu): 16px shape, elevation 2, and menu items with a concentric 10px radius, an on-surface state layer and explicit disabled text.
  - **Tooltip**: inverse surface on its own z-tier (`--z-tooltip`), so it no longer sits on the popover tier, and it now flips correctly in dark mode.
  - **Toast / Toaster**: an inverse-surface snackbar with an `inverse-primary` action.
  - **Card**: the elevated surface plus a soft alpha hairline. Shadows only for `surface` and `interactive`; `interactive` uses the state layer and a spring lift.
  - **Navigation**: TopNav and NavigationMenu items are capsules with state layers. The Sidebar is a tonal panel without a divider, and its active item is a secondary-container pill instead of a solid brand fill.
  - **AppHeader**: a glass header's account menu offers the glass intensity dial (Clear / Balanced / Tinted / Solid).

- 14d2e1a: Glass 2.0 (design refresh Phase 3).
  - **Recipe**: the fill is the surface role at the dial's opacity (`color-mix`), so dark glass needs no separate values. `backdrop-filter` is `blur + saturate`, and the edge is a hairline with a top specular highlight and a bottom rim. Same `surface="glass"` API.
  - **Thickness** scales with size: buttons are thin (8px blur, elevation 1), bars and popovers regular (16px, elevation 2), dialogs and drawers thick (28px, elevation 3). Set `data-glass-thickness` to override.
  - **Intensity dial**: `ThemeProvider` gains `glass` / `setGlass` (`'clear' | 'balanced' | 'tinted' | 'off'`), persisted under `nexub-glass` and applied pre-paint by `ThemeScript`. It sets `data-glass` on `<html>`, and any ancestor can set it too.
  - **Variants**: `data-glass-tint="primary"` for the single emphasised action, and `data-glass-variant="clear"` over imagery only.
  - **Scroll edge**: `TopNav.Root` / `AppHeader` accept `scrollEdge="soft" | "hard"`. Soft dissolves content under the bar instead of showing a divider.
  - **Button `variant="glass"`** (thin glass).
  - **Fallbacks are solid** under `prefers-reduced-transparency`, `prefers-contrast: more` (plus a 2px outline), `forced-colors`, `data-glass="off"`, and in browsers without `backdrop-filter`.

## 1.3.0

### Minor Changes

- d907d10: **Strict CSP: `Sheet` / `Drawer` can lock scroll without an injected `<style>`.**
  - New `scrollLock` prop on `Sheet.Root` / `Drawer.Root`: `"style"` (default, unchanged) or `"class"`. With `"class"`, page scroll is locked by the `nexub-scroll-lock` class from `@nexub/themes/base` on `<html>` (keeping the scrollbar's space, so nothing shifts) instead of Radix's injected `<style>` tag, which `style-src 'self'` blocks. The sheet stays modal: focus trap, hidden background for screen readers, Escape and outside-click still work.
  - `SettingsLayout`'s phone menu uses `scrollLock="class"`, so it opens under a strict CSP with no console error and the page behind is locked.
  - `@nexub/themes/base` also ships Radix's scrollbar-hiding rule for `ScrollArea` and `Select` viewports, so they look right when a strict CSP blocks Radix's `<style>` tag.
  - New docs page, Getting Started → Strict CSP: which components are CSP-safe and how to use the others.
- d907d10: **`Sidebar.Header` with a product logo and a status.** New `Sidebar.Header` takes the logo as children and an optional `status` (e.g. a "Live" `Badge`). They sit on one row when they fit; otherwise the status moves under the logo. When the sidebar is collapsed, the status is visually hidden but still announced.
  - `Logo` with `product` truncates the product name with an ellipsis when its container is too narrow, instead of overflowing.
  - `SettingsLayout`'s top bar lets a long product logo shrink and truncate next to the actions.

## 1.2.0

### Minor Changes

- d296fe3: **New pattern `AppLauncher`** (the "waffle" app switcher), replacing the copies hand-built in each app.
  - `<AppLauncher apps={[{ id, name, href, icon?, current? }]} onNavigate? surface? label? />`: an `IconButton` ("Nexub apps") opens a 320px `Popover` (aligned to the end) with a 3-column grid of app tiles (40px rounded icon and name).
  - Missing or broken icons fall back to an `Avatar` with initials. The current app is subtly highlighted and marked `aria-current="page"`.
  - Keyboard: opens with focus on the current app; arrow keys move through the grid, Home/End jump to the ends. `onNavigate(app)` takes over plain clicks for client-side routing; modified clicks still open the link.
  - `surface="glass"` supported. Renders nothing for an empty list.
  - `@nexub/icons`: new `Apps` icon (3×3 dots).

- d296fe3: **New pattern `SettingsLayout`** (the My Account layout) and **`SettingsRow`**.
  - Full-width frame: a `TopNav` with `logo` and `actions` slots, and a left `Sidebar` of sections built from `items: { id, label, icon, href }[]`, with `activeId` highlighted. It works with any router: `onSelect(item)` takes over plain clicks, and `href` still works for modified clicks.
  - Under 768px the sidebar becomes a menu button that opens a left `Sheet` with the same items. Choosing one closes it.
  - Content area (max width 3xl) with an optional page header (`title`, `description`). Children are sections: use `SettingsLayout.Section` (a `Card` with an optional title and description).
  - `SettingsRow` (also `SettingsLayout.Row`): label (and optional description) on the left, value in the middle, action on the right. It stacks on phones.

## 1.1.0

### Minor Changes

- 50236f4: ESM-only packages, working tree-shaking, and RSC-safe builds.
  - **Breaking:** `@nexub/react`, `@nexub/patterns` and `@nexub/icons` ship ESM only (CJS builds removed). `@nexub/tokens` exports gain a `default` condition, so `require('@nexub/tokens/tailwind')` now works on Node ≥20.19.
  - `@nexub/react` and `@nexub/patterns` are built per component and every output file starts with `'use client'`, so they import cleanly from Next.js Server Components. A single-component import drops from ~130 KB gz to ~6–9 KB gz.
  - `@nexub/icons`: unused icons are now tree-shaken (one icon ≈1 KB gz, was ≈10 KB).
  - The Tailwind preset now registers `tailwindcss-animate`, so component enter/exit animations actually render. `tailwindcss` is an optional peer of `@nexub/tokens`.
  - `@nexub/themes`: dark mode is no longer forced when `data-theme` is absent; with no attribute the OS preference decides.
  - **Breaking:** `ThemeProvider` drops the `attribute` prop (`class` mode never matched the theme CSS). `system` mode now removes `data-theme` instead of setting it, and the provider no longer causes hydration mismatches. `useMediaQuery` starts `false` on first render.

### Patch Changes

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

## 1.0.0

### Patch Changes

- Updated dependencies [099ed36]
  - @nexub/react@1.0.0
  - @nexub/tokens@1.0.0
  - @nexub/icons@1.0.0
