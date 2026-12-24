# @nexub/tokens

## 13.3.0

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

- 1761679: **13.0 Calm Depth: new light and dark colours.** Role names stay; values change, so every app gets the new look on update.

  - **Light:** the page (`surface`) is one step toned (#f5f6f8) and cards (`surface-container-low`) are white, so content separates by tone, not borders. Before, cards were a step _darker_ than the page.
  - **Dark ("Graphite"):** a neutral grey ramp with clear layers (page #18191b, cards #222325, fields #2d2e30, hover #343537, selected nav #3c3d40) instead of near-black.
  - **Primary:** a clear blue (#0b66d6 light, #1a6fe1 dark) with **white text in both schemes**; before it was indigo, and pastel with dark text in dark. Greys move from warm to a faint cool grey.
  - **New roles:** `primary-text` (primary as text or an icon on a surface; use it for links: the dark primary fill is only 3.3:1 as text on a card), `selected` (a selected list row).
  - **New tokens:** the person palette (`--color-person-{1..8}-container`, `--color-on-person-{1..8}-container`, `--color-person-{1..8}`, also `color.people` in `@nexub/tokens/native` and `dist/json/people.json`), `--color-online`, `--color-like`, `--color-bubble-out`, `--color-ring-new`, `--color-edge` (`color.status` natively) and `--elevation-0-5` (Tailwind `shadow-elevation-0-5`).
  - Seed theming (`createSeedTheme`) follows the new primary tones and returns `--color-primary-text`.

  **Migrating:** text that used `var(--color-primary)` (or `text-primary`) on a surface should use `--color-primary-text`. Cards placed on `surface` instead of `surface-container-low` will no longer stand out in light. Hard-coded greys won't follow the new ramp: search for `#`, `rgb(`, `--color-neutral-*`, `--color-bg-*` and `--color-border-*`.

### Minor Changes

- c54be2d: **13.0 Calm Depth: new app icon tiles, and the Assist app.**

  - **Dark tiles** are graphite (a vertical #3c3d40 → #1d1e20 gradient, matching the new dark surface ramp) instead of near-black, with a white line glyph instead of violet. The violet halo is gone; the soft sheen and thin light edge stay.
  - **Light tiles** draw the glyph in the new blue primary (#0b66d6) on white instead of violet.
  - **Hub tile** (`app-icon.svg`, `app-icon-light.svg`, `favicon.ico`, `mobile/nexub-*`) shows the Nexub mark in its own brand colours on both tiles.
  - iOS and Android icons and the favicon are regenerated from the same sources; Android monochrome icons are unchanged.
  - **New: Assist** (`assist`), Nexub's support-ticket app: `app-icon-assist.svg`, `-light.svg`, `-192.png`, `-512.png` and `mobile/assist-*`. `assist` is also a new app key in the `os` division (`data-product="assist"`, `PRODUCT_KEYS`, `@nexub/themes/products`, native `color.spot.assist`).

  **Migrating:** nothing to change in code. If an app copies the brand files at build time, it gets the new tiles on update; check any screenshot or store listing that shows the old violet icons.

## 12.10.2

## 12.10.1

## 12.10.0

## 12.9.0

## 12.8.0

### Minor Changes

- eb4c186: Smaller published JavaScript, with no change to any export, type or behaviour:

  - `@nexub/react`, `@nexub/patterns`, `@nexub/marketing`, `@nexub/diagram`, `@nexub/core`, `@nexub/icons` and `@nexub/tokens` ship their JavaScript minified, with a source map beside every file (`.js.map`, which includes the source). Stack traces and debuggers show the original TypeScript. Gzipped, the `@nexub/react` main entry is 18% smaller, `@nexub/patterns` 19%, `@nexub/diagram` 25%, `@nexub/core` 14% and `@nexub/tokens/seed` 54%.
  - Nothing else changes: the same files and entry points (one module per component, so tree-shaking works as before), `'use client'` where it was, the `/* @__PURE__ */` annotations written in the source (every icon, the phone country table), property names, function and component names, and the type declarations.
  - `@nexub/tokens/css/rem` (empty since 3.0) keeps a one-line comment instead of two.

## 12.7.0

### Minor Changes

- b3450fe: **Codemods for the top app workarounds** (12.7): `nexub-migrate --codemod <ids>` (or `all`), opt-in, a dry run with a diff by default (`--dry`), `--write` to apply. Each rewrites only the unambiguous case and reports the rest.

  - `text-weight`: `<Text className="font-medium …">` → `<Text weight="medium">` (`font-normal` → `regular`).
  - `text-truncate`: `<Text className="truncate">` → `<Text truncate>`.
  - `button-full-width`: `<Button className="w-full">` → `<Button fullWidth>`.
  - `admin-ui-wrappers`: `CheckboxField` and `SwitchField` from your wrapper package (`--wrapper-package`, default `@nexub/admin-ui`) → `@nexub/react` (`hint` → `description`, `onChange` → `onCheckedChange`), `Metric` → `StatCard` from `@nexub/patterns` (`invert` → `tone="bad-when-high"`). `ComboboxField` and `askText` (→ `usePrompt()`) are reported, not rewritten.
  - Dynamic classNames (`cn(…)`, `${…}`), spreads, a prop already set and props with no 1:1 match are reported with the reason. No default rule changes.

- d0f305c: Smaller published files, with no change to any style, value or component:

  - `@nexub/themes`: the exports now point at `dist/`, a copy of `src/` without comments (src/ is still published, comments included). The same import paths work; `@nexub/themes/core` is 31% smaller gzipped, `@nexub/themes/base` 32%.
  - `@nexub/tokens`: `css` drops the per-token description comments (they stay in `dist/json`), and the JavaScript token objects ship on one line. Same variables and values.
  - `@nexub/react-native`: `lib/` is compiled without comments or indentation; source maps still point at `src/`, which keeps every comment. The main entry is 30% smaller gzipped.

- ca33f98: **Usage scanner per app** (12.7, closes R6): `nexub-usage --apps <app-dir>…` prints one adoption report per app. The existing table, `--json`, `--css` and `--prune` are unchanged.

  - Counts the Nexub components each app renders and the props it passes to each, the `@nexub` versions its `package.json` files ask for, and deprecated or removed APIs (from the `nexub-migrate` rules).
  - Counts local overrides: a `className` that restyles a Nexub component (classes that only place it, such as margin, width or flex, are left out), `style` on one, CSS or Tailwind that targets `.nx-*` classes, and app code that redefines a Nexub custom property.
  - Flags likely copies of Nexub parts (a heuristic): a local component with a Nexub component's name that draws its own markup, or one that sets an ARIA role a Nexub part owns.
  - `--wrapper <package-dir>` reads a workspace package that wraps Nexub parts (such as an app's own admin kit) and counts its users as indirect users of the parts each wrapper renders. `--stopgaps <file>` lists wrapper exports Nexub has replaced and reports which apps still import them. `--parts <file>` gives the component list for copies when the Nexub packages are not installed; `--tests` includes test and story files; `--json` prints the full reports.
  - The docs have a new Components › Adoption page: a health scorecard for each Nexub app (version, coverage, overrides, copies, deprecated APIs, admin-ui stopgaps left, and a grade whose rule is on the page), the admin-ui tracker, and the scan's findings for 13.x.

## 12.6.0

### Minor Changes

- d5dd83a: APCA contrast and Figma variables with aliases (12.6).

  - `apcaContrast(text, background)` from `@nexub/tokens/seed` returns the APCA lightness contrast (Lc, APCA-W3 0.1.9): positive for dark text on light, negative for light on dark. It sits beside `contrastRatio` (WCAG 2), which stays the gate; the token contrast tests now report APCA Lc next to each WCAG ratio.
  - New `@nexub/tokens/figma/variables/*.tokens.json`: W3C Design Tokens (DTCG) files for Figma's native variables import, as three collections. Primitives holds the reference palette, spacing, radius, shape, sizes and type scale. Product has a mode per `data-product` (default, leap, bookub, payub, founderub). Color has light and dark modes at each contrast level, and its roles alias the primitives with DTCG `{ref}` syntax. The Figma page in the docs covers importing and updating them.

  The existing `@nexub/tokens/figma/*.tokens.json` files, the CSS, the Tailwind theme and the native tokens are unchanged.

- 0f3c2d9: **Token tiers complete** (12.6, closes R3): reference tokens → semantic roles → component tokens, each tier aliasing the one before it. No token value changes.

  - Chip joins the component tier: `--chip-neutral-bg`, `--chip-neutral-fg`, `--chip-neutral-border` (the neutral tone) and `--chip-radius`. Like every component token they are unset by default and fall back to the role Chip used before, so nothing changes until you set one.
  - `@nexub/tokens/json/component` now names the docs pages that read each group (`$extensions["dev.nexub"].docs`), and each covered component's docs page has a generated "Design tokens" section listing its tokens and the role each one aliases. The Tokens foundations page explains the three tiers.
  - Native parity gap: `@nexub/tokens/native` has no component tier yet (native components read the semantic roles directly); its output is unchanged.

## 12.5.0

## 12.4.0

## 12.3.0

### Minor Changes

- c9a48cb: Motion presets by intent: `enter`, `exit`, `emphasis`, `success` and `attention`, each an alias of a spring token. `@nexub/tokens` adds `--motion-preset-<intent>-easing` / `-duration`, Tailwind `ease-<intent>` / `duration-<intent>`, `tokens.motion.preset` and `native.motion.preset`.
  `@nexub/themes` adds utility classes `nx-motion-enter`, `nx-motion-exit`, `nx-motion-emphasis`, `nx-motion-success` and `nx-motion-attention` (part `motion-presets`); under `prefers-reduced-motion` enter and exit land at once and the rest don't move. Overlays, the shake, the count tick, the success check and the signature Switch thumb now read their preset (same springs, no visible change).
  `@nexub/react`: Switch and Toast now use the matching presets (same springs, no visible change).
  `@nexub/react-native` adds `nxPreset(intent)` (a `withSpring` config that follows Reduce Motion), the `MotionPreset` type, a `success` haptic token and `presetHaptic` (emphasis → selection, success → success, attention → warning). New opt-in `haptic` on `Banner` and on `toast({ … })` plays the tone's haptic (success, warning, or the error haptic for danger), off by default and silent when the user turned haptics off or the platform has none. Toast and Dialog springs now read `nxPreset('enter' | 'exit')` (same values).

## 12.2.0

## 12.1.0

### Minor Changes

- b3bc381: 12.1 Performance: load only the CSS your components use (opt-in). Guide: `/getting-started/css-size`.

  - **`@nexub/themes/base-lean` and `/core-lean`:** `base` and `core` without the CSS of particular components (drawer, charts, Aurora, Celebrate, dialog surfaces, sheet, reorder and 16 more). Each of those is now `@nexub/themes/parts/<name>.css`. `base` and `core` still load every part, in a new order: global rules first, then the parts. Nothing else changes for apps that keep them.
  - **`nexub-usage --css <file>`** (`@nexub/tokens`): writes the parts and the `@source` lines for the components an app imports from `@nexub/react`, `@nexub/patterns` and `@nexub/marketing`, following each one to the files it uses. `--check` fails CI when the file is stale.
  - **`nexub-usage --prune <css> --js <code>`:** after the build, removes the Nexub custom properties that no stylesheet or script names. Only Nexub's own properties, never the app's.
  - **`dist/css-manifest.json`** in `@nexub/react`, `@nexub/patterns` and `@nexub/marketing` (exported as `./css-manifest.json`): what `--css` reads.
  - A typical page (15 components) goes from 43.5 kB to 21.2 kB gzip. CI checks it stays under 21.9 kB (`pnpm check:css-page`).

## 12.0.0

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

## 11.8.0

## 11.7.0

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

### Minor Changes

- a628cc5: 11.4 Boards, steps and calendars. Closes the platform gaps #12, #13, #14, #22 and #24 (ROADMAP_11.x.md). Additive and opt-in; no default changes. The diagram canvas (#34, `@nexub/diagram`) waits for its RFC (#713).

  - **Kanban** (#12): `readOnly` (no drag handles), `canMove({ item, from, to })` refuses a drop before it lands (a WIP limit), `dropTargets` outside the columns (Archive, Trash; the keyboard reaches them after the last column), `renderColumnHeader` and `renderColumnFooter` (a WIP badge, quick add), swimlanes (`lanes` + `getLane`), card `getTone`, `columnWidth`. `onChange` gets a second argument naming the moved card and where it went.
  - **Stepper** (#13): per-step `status`: `complete`, `current`, `upcoming`, `error`, `warning`, `skipped`, `cancelled` (named as in StatusSteps, read after the label); `description` takes any content; `actions` under a step. **Deprecated:** `current={-1}` meaning "every step done", removed in 12.0. `npx nexub-migrate --rules deprecated-in-11` reports it (a new rule, on by default).
  - **EventCalendar** (#14): `onEventMove` to drag an event to another day or time, with a keyboard alternative (Alt+Arrow, then arrows, Enter) and announcements; `editable: false` per event; `renderDayAction` (per-day add); `eventActions`; `legend`.
  - **Sortable** (#22): `layout="grid"` (2D keyboard moves), `disabled` and per-item `isLocked`, `variant="flat"`, items without an `id` (stable keys), and `Sortable.Group` / `SortableGroup` for moves between lists. The shared reorder hook gains `canMove`.
  - **ResourceTimeline** (#24, new): one row per person and days across, cells from `getCell` with tones, `onCellActivate` for the app's own editor (a grid with arrow-key navigation), footer and row totals, weekends shaded, today marked. Reference screens: People rosters, PayHub team leave.
  - **Native parity:** the native Stepper, Kanban, calendar and lists have none of these props yet; no native twin of ResourceTimeline.
  - **The platform can delete** these stopgaps and hand-built screens: the Command Hub calendar's drag layer, the Leap day list actions, the roster grid, admin-ui's sortable grid and its read-only board, and the `current={-1}` workarounds.

## 11.3.0

## 11.2.0

## 11.1.0

## 11.0.0

### Major Changes

- 40b2b2f: 11.0 Better defaults and one source for the product accent. The first major by RFC (`RFC_11.0.md`): two breaking changes, both announced in 10.x. Run `npx nexub-migrate --rules changes-in-11` (add `--write` to apply the import rewrites, `--check` in CI), then read "Migrating to 11.0" in the docs.

  - **Breaking:** the four hand-written product theme files are removed: `@nexub/themes/leap`, `/bookub`, `/payub` and `/founderub` (deprecated in 10.3). Import `@nexub/themes/products` instead: the generated map sets the same `[data-product]` accent for these four and for every other app. `@nexub/react/styles.css` now imports the map, so apps that only import that stylesheet change nothing. `data-product`, `ThemeProvider product` and the accent tokens are unchanged. The codemod rewrites the imports (JS and CSS).
  - **Breaking:** the default of `sheet` changes from `false` to `'auto'`: a bottom sheet below 48rem (768px), the usual popover above. On `Select.Content`, `MultiSelect`, `Autocomplete`, `DatePicker`, `DateRangePicker`, `DateTimePicker`, `DropdownMenu.Content`, `ContextMenu.Content`, `Menubar.Content`, `Popover.Content`, `SplitButton`, `SavedViews`, `Breadcrumb.Trail`, `AlertDialog.Content` and `CommandPalette` (@nexub/react), and `NotificationCenter`, `AppLauncher` and `AppHeader` (@nexub/patterns). Components built on them follow (the country list of `PhoneInput`, the filters of `DataTable` and `FilterBuilder`). Pass `sheet={false}` to keep a popover on small screens. `Dialog.Content` is unchanged (`sheet` stays off by default). The codemod reports every overlay without a `sheet` prop and rewrites none.
  - **Postponed to the major after 11:** removing sizes outside the shared scale and aligning the web and native variant names. Neither was deprecated in 10.x; they will be deprecated in an 11.x minor with a codemod first. No native API changes: `@nexub/react-native` stays alpha.
  - **Docs:** a generated playground on 126 component pages and a States section on 80, a searchable token explorer at /foundations/tokens, breadcrumbs, previous and next links, an "On this page" sheet on phones, search that remembers recent items, and a landing page that shows the 23 page templates. Native components stay alpha.

## 10.9.0

### Minor Changes

- c71bb65: 10.9 Native, next level, and the 11.0 release candidate. 10.9.x is published under the npm tag `next`; `latest` stays on 10.8.x until 11.0.

  - **Native look**: `NexubNativeProvider expression="vivid"`, `product` accepts every product in the generated map, and the theme exposes the product accent. Category colours on `Badge` and `Avatar`, new `IconChip`, `StatCard`, `NumberTicker`, a gradient main action and tone-aware tonal buttons. `dynamicColor` follows the Android 12+ system accent (opt-in). `useBreakpoint` and `useResponsive` for tablets and landscape.
  - **Gestures on the UI thread**: BottomSheet, Toast, SwipeableRow and Slider read touches with react-native-gesture-handler worklets. **`react-native-gesture-handler` >= 3 is now a required peer**: wrap the app root in `GestureHandlerRootView`.
  - **New native twins** (#302): `Tabs`, `Table`, `Rating`, `Tooltip`, `StepIndicator` (alias of `StepProgress`), plus twins of `DescriptionList`, `ComparisonBar`, `PhoneInput`, `Countdown` and the `StatusSteps` pattern.
  - **QR codes** (#305): `QRCode` on web and native (always dark on light, value shown as text) and native `QRScanner` (optional `expo-camera` peer, with permission states, torch and a manual-entry fallback). The encoder is `encodeQR` in `@nexub/core`.
  - **Toward 11.0**: `npx nexub-migrate --rules changes-in-11` rewrites the four deprecated product theme imports and lists overlays that rely on the old `sheet` default. See "Migrating to 11.0" in the docs and RFC #662.
  - Device baselines for the pattern screens are also captured in dark, high contrast, RTL and (iOS) large text. The mobile demo gains a small connected app under `/demo`.

## 10.8.0

## 10.7.0

## 10.6.0

## 10.5.1

### Patch Changes

- c60dbed: Tailwind 4: `bg-surface`, `text-surface` and `border-surface` now work. The `surface` colour role was dropped from `@nexub/tokens/tailwind.css` because the `color.surface.*` token tree overwrote it, so those classes generated nothing.

## 10.5.0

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

### Minor Changes

- 4e7fbf9: Division mega-menu and division/app themes, for the nexub.com rebuild. Nothing is removed and apps that set neither `data-division` nor a new `data-product` key look the same.

  - **MarketingNav**: an item with `columns` opens a grouped mega-menu as wide as the container: up to 5 columns (3 + 2 below `xl`), each a labelled list whose title can link to the division page and take a division tint (`accent`), with an optional `footer` strip and `feature` card. In the mobile sheet each column is an accordion section. Links take a `badge` ("Coming soon") that is part of the link's name, on flat `items` menus too. Menu links now show the focus ring. New types `MarketingNavColumn` and `MarketingNavGroup`.
  - **Fix**: with `@nexub/themes/glass` loaded, the header's soft scroll edge was a mask that also hid the open mega-menu. MarketingNav no longer sets it.
  - **Tokens**: accent scales for the five divisions (`--color-accent-os-50` … `-950`, `-fill`, `-fill-hover`; also commerce, fintech, intelligence, autonomous) in CSS, Tailwind, JSON and JS; `native.color.divisions` and Figma `division` variables; the division → apps map at `@nexub/tokens/json/divisions`.
  - **Themes**: `@nexub/themes/divisions` (and `@nexub/themes/divisions/os` etc.) for `data-division`; `@nexub/themes/products` for every app under `data-product` (people, contracts, forms, commerce, money, capital, mind, go, command-hub, runner, plus the aliases book-hub, payhub, founder-hub). Generated from the token map; the per-product files stay.
  - **Components**: Card `accent` accepts `ProductKey | DivisionKey` (exported from `@nexub/react/Card` and `@nexub/core`). `division` on Hero, SectionHeader, ProductGrid, ProductCard and CTABand sets `data-division`; in marketing mode the eyebrow and the CTA band take the division's colour.
  - **Server components**: `@nexub/react/Marquee` is a new server-safe entry. LogoStrip and MarketingFooter use it, so they no longer bring the client-side Motion components onto a server-rendered page.

- ca95534: One typeface: Plus Jakarta Sans everywhere. Inter is no longer part of the design system.

  - `--font-family-sans` is now Plus Jakarta Sans, the same as `--font-family-display` (both tokens stay). Interface text, controls and body copy change face; sizes, weights and line heights are unchanged. Plus Jakarta Sans runs a little wider than Inter, so check tight layouts.
  - `@nexub/themes/base` (and `/fonts`) ships only the Plus Jakarta Sans files (latin, latin-ext, vietnamese; normal and italic). Other scripts fall back to the system font.
  - React Native: `nexubFonts` loads Plus Jakarta Sans 400–800 and no Inter files (`Inter_*` keys are gone; `useFonts(nexubFonts)` needs no change).
  - With `next/font`, load `Plus_Jakarta_Sans` for both `--font-family-sans` and `--font-family-display`.
  - Body roles (`body-lg`, `body-md`, `body-sm`) have no letter-spacing now: the small negative tracking was tuned for Inter and made Plus Jakarta Sans too tight.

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

### Minor Changes

- 70e0436: 8.0: new defaults. No new features. Every change below shipped as an opt-in in 7.x, and `npx nexub-migrate --rules changes-in-8` reports where your code is affected. See "Migrating to 8.0" in the docs.

  - **Signature is the default look.** Set `data-style="classic"` on `<html>` or any wrapper to keep the 7.x Material-derived look until 9.0; `data-style="signature"` inside a classic wrapper switches back. React Native: `NexubNativeProvider` defaults to `style="signature"` (`style="classic"` keeps 7.x).
  - **`scrollLock` defaults to `"class"`** on `Dialog.Root`, `AlertDialog.Root`, `Drawer.Root` / `Sheet.Root` and `CommandPalette`: no injected `<style>`, so it works under a strict CSP. It needs `@nexub/themes/base` (the `html.nexub-scroll-lock` rule). `scrollLock="style"` keeps Radix's lock.
  - **`safeHref` is strict by default,** and so is every Nexub link that uses it: only relative URLs, `#…`, http(s), `mailto:`, `tel:` and `sms:` render. `safeHref(url, { strict: false })` allows custom schemes again (script-capable schemes stay blocked).
  - **Removed: the legacy motion tokens** `--duration-{instant,fast,normal,slow,slower}` and `--ease-{linear,in,out,in-out,out-expo,spring}` (deprecated in 7.3). Use the spring tokens, e.g. `var(--motion-spring-effects-default-duration)` and `var(--motion-spring-effects-default-easing)`.
  - **Removed: the `easing` prop** on `Fade`, `Scale`, `Slide` and `Collapse` (deprecated in 7.3). `duration` rides the spring tokens.

## 7.9.0

### Minor Changes

- f36913e: 7.9: the Signature look (opt-in) and the 8.0 release candidate.

  - **New** `data-style="signature"` on `<html>` (or any subtree): the same contrast-guaranteed role engine with Nexub's own face. Neutral grey surfaces with a faint warm outline instead of lavender tints, 10px controls and fields with 16px cards, a primary seeded from the Nexub brand indigo, neutral-tinted tonal containers instead of pastels, tighter display tracking, tabular numerals in tables, and crisper hairline elevation. Chips, toggles, segmented controls and pill tabs stay full pills (`--shape-pill`). Every role pair is tested for WCAG AA in both styles.
  - Under Signature, `Switch` is a full-thumb switch; radio dots and checkbox ticks animate in on the springs.
  - React Native: `<NexubNativeProvider style="signature">`.
  - 8.0 RC: every 7.x deprecation is frozen with its removal version; `nexub-migrate --rules changes-in-8` reports what 8.0 changes in your code; **new** docs page "Migrating to 8.0". In 8.0 Signature becomes the default (`data-style="classic"` keeps today's look), `scrollLock="class"` and strict `safeHref` become the defaults, and the legacy motion tokens and `easing` prop are removed.

## 7.8.0

## 7.7.0

## 7.6.0

## 7.5.0

## 7.4.0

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

## 7.2.0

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

## 6.5.0

## 6.4.0

## 6.3.0

## 6.2.0

## 6.1.0

## 6.0.0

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

## 5.4.0

## 5.3.0

## 5.2.0

## 5.1.0

## 5.0.1

## 5.0.0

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

### Minor Changes

- 82df5ba: 4.0: removes what 3.9 deprecated, and nothing else.

  - **Removed: the Tailwind 3 preset** (`@nexub/tokens/tailwind`) and its `tailwindcss-animate` dependency. Use Tailwind 4 with `@import "@nexub/tokens/tailwind.css"`; the utilities keep their names. The `tailwindcss` peer is now `^4.0.0`. `nexub-migrate --rules tailwind-3-preset` still finds any leftover import.
  - **Removed: Expo SDK 57 support.** `@nexub/react-native` now needs Expo SDK 58 or later (`expo-glass-effect`, `expo-haptics` and `expo-screen-capture` peers `>=58.0.0`).
  - No component API changed. If you were clear of the 3.9 warnings, 4.0 is a version bump. See Migrating to 4.0 in the docs.

## 3.9.0

### Minor Changes

- 474744c: 4.0 release candidate.

  - **The API is frozen until 4.0.** 3.9 adds no features: only the deprecations below and fixes. 4.0 removes exactly these, and changes no component API.
  - **Deprecated: the Tailwind 3 preset** (`@nexub/tokens/tailwind`). It now logs a one-time warning when it loads, and its type is marked `@deprecated`. Move to Tailwind 4 with `@import "@nexub/tokens/tailwind.css"`; the utilities keep their names.
  - **Deprecated: Expo SDK 57** for `@nexub/react-native`. 4.0 requires Expo SDK 58 or later.
  - **`nexub-migrate` rule `tailwind-3-preset`** finds every use of the Tailwind 3 preset (report only): `npx -p @nexub/tokens nexub-migrate . --rules tailwind-3-preset`.
  - **New guide: Migrating to 4.0**, with the removals, the codemod and the Tailwind 4 and Expo SDK 58 steps.

## 3.8.0

## 3.7.0

### Minor Changes

- b1bf182: Data and governance.

  - **`nexub-usage`**: a new CLI in `@nexub/tokens` that counts which `@nexub` exports your code imports, per package and export, across one or more folders. Run `npx -p @nexub/tokens nexub-usage ./apps/web ./apps/admin` for a Markdown table or add `--json`. Share the result with the design system team so deprecations and codemods follow real usage.
  - **Component status page** at /components/status: every component and pattern with its lifecycle status on web and native (alpha, beta, stable, deprecated), the version it was added in and last changed in, and a count per status.

## 3.6.0

### Minor Changes

- 11c151d: SwiftUI and Jetpack Compose tokens.

  - **`@nexub/tokens/swift/NexubTokens.swift`** and **`@nexub/tokens/compose/NexubTokens.kt`**: the tokens as native source. Each has a colour set per scheme and contrast level (`light`, `dark`, `lightHighContrast`, `darkMediumContrast`…) with every role (`primary`, `onPrimary`, `surfaceContainerHigh`…), plus spacing (`space4`), radius (`radiusLg`), shape, sizes and the type scale (`typeBodyMd`: size, line height, weight, tracking) in points or dp.
  - Built from the same resolved values as `@nexub/tokens/native` and the web tokens, with a test that fails the build if they drift; the Swift file type-checks against the iOS 17 SDK.
  - Documented on Getting started → React Native.

## 3.5.0

### Minor Changes

- 147da58: Figma variables.

  - **`@nexub/tokens/figma/*`**: the tokens as Figma variables in the W3C Design Tokens (DTCG) format, one file per mode. `color.<light|dark>.<standard|medium|high>.tokens.json` holds every colour role and the four product brands resolved to hex; `primitives.tokens.json` holds spacing, radius, shape, sizes and the type scale as numbers. Import them with Figma's Import variables (one collection, six modes) or Tokens Studio.
  - Built from the same resolved values as `@nexub/tokens/native`, and a test fails the build if they differ, so a Figma library made from them can't drift from the code.
  - New docs page: Getting started → Figma, with the import steps and download links.

## 3.4.0

## 3.3.0

### Minor Changes

- 6a0521b: Theme builder.

  - **nexub.design/foundations/theme-builder**: pick one brand colour and see the accent family live on real components in light and dark, at standard, medium and high contrast. Every text pair is checked against WCAG 2.2 (4.5:1), including the accent on the actual surface. Export the theme as CSS, React (`<ThemeProvider seed>`), React Native (`<NexubNativeProvider seed>`) or W3C design tokens (DTCG JSON).
  - **`createSeedStylesheet(seed, { target, selector })`** in `@nexub/tokens/seed`: the whole seeded theme as one stylesheet, with all three `data-contrast` levels and `prefers-contrast: more`, layered like the built-in roles so the contrast switch works with your brand.
  - **`createSeedTokens(seed, options)`**: the seeded roles as DTCG JSON, one document per scheme, for Figma Variables, Tokens Studio or Style Dictionary.
  - **`contrastRatio(a, b)`**: the WCAG 2.x contrast ratio of two hex colours.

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

### Minor Changes

- 1ea35c1: **Breaking:** spacing, radius, shape, control heights, type sizes and line heights in `@nexub/tokens/css` are in rem by default, using the values of the 2.6 opt-in layer. At a 16px root they match the old px values. Remove any px `font-size` on `html` (such as `62.5%` tricks), or everything shrinks with it. `@nexub/tokens/css/rem` stays importable but is now empty. The JS tokens and `@nexub/tokens/native` keep px and points.

  `nexub-migrate` no longer rewrites `--color-ring-default`, `--color-ring-offset` or `--color-accent-500`, because brand themes override them; 2.9 changed them to `--color-primary`. Its alias table is now frozen, since `@nexub/themes` no longer declares the aliases.

- 1ea35c1: **Breaking:** the legacy colour names are removed. These are the 57 names `nexub-migrate`'s `legacy-tokens` rule rewrites (`--color-text-primary`, `--color-bg-default`, `--color-success-500`, `--color-semantic-*` …) and the 9 color-mix border aliases (`--color-success-border`, `--color-semantic-success-border` …).
  - `@nexub/themes` drops their aliases from `base.css` and `light.css`.
  - `@nexub/tokens` drops the old static values behind 35 of them: the `color.bg`, `color.border` and `color.semantic` groups, and `color.text` and `color.surface` apart from `text.disabled` and `surface.warm`. They disappear from the CSS variables, the Tailwind preset and `tailwind.css` utilities (`bg-bg-default`, `text-text-primary` …), the JS tokens and `tokens.json`. Without the themes' aliases they would have fallen back to light-only hex values, so removing them is the safer break.
  - Use the Calm Depth roles; `npx nexub-migrate src --write` moves CSS and class strings over.
  - `--color-ring-default`, `--color-ring-offset` and `--color-accent-500` stay, because brand themes override them.
  - `@nexub/themes/light` stays importable.
  - `@nexub/tokens/native` is unchanged, since it only ever carried roles.

  **Breaking:** `html` now has `font-size: 100%` instead of `16px`, so the rem tokens follow the user's browser font size. Nothing moves at the browser default.

## 2.9.0

### Minor Changes

- 872350c: `nexub-migrate` gains a `deprecated-components` rule for the 3.0 removals: `Banner` and `Callout` become `Alert`, `Tag` becomes `<Badge variant="soft">`, and `StatusPill label="x"` becomes `<Badge variant="soft">x</Badge>`. It also renames the `*Props` types and dedupes imports. It reports `StatusPill dot`, the `*Variants` exports and uses outside JSX. New docs page: Migrating to 3.0.

## 2.8.0

## 2.7.0

### Minor Changes

- 3ca7a3f: Component token tier. Button, the text fields (Input, Textarea, Select), Card and Badge now read component tokens such as `--button-filled-bg`, `--field-border` and `--card-radius`, each falling back to the role it used before, so nothing changes by default. Set one on any element to restyle that component below it, without changing the roles other components share. The tokens are unset by default, so nested `data-theme`, `data-contrast` and `data-product` keep working. The list is published in DTCG format as `@nexub/tokens/json/component`, and a test keeps it in step with the components.

## 2.6.0

### Minor Changes

- ba4b800: Opt-in rem layer. Import `@nexub/tokens/css/rem` after `@nexub/tokens/css` (and `@nexub/themes`) and spacing, radius, shape, type sizes, line heights and control heights switch to rem, compact density included. At the default 16px root nothing moves; when a user raises their browser's default font size, text, spacing and controls grow together. Hairlines (1px), capsules, shadows, icon sizes and breakpoints stay in px. rem becomes the default in 3.0; React Native keeps points.

## 2.5.0

## 2.4.0

## 2.3.1

### Patch Changes

- c67c72a: Published with npm trusted publishing (OIDC) from the `Nexub-AI/nexub-ds` release workflow, so every version now carries npm provenance: you can check on npmjs.com that it was built from this repository's source. No code changes.

## 2.3.0

### Minor Changes

- 23d164c: Tailwind CSS 4 support. Consumers on Tailwind 3 are unaffected: keep using the `@nexub/tokens/tailwind` preset.

  - `@nexub/tokens`: the optional `tailwindcss` peer now accepts `^3.0.0 || ^4.0.0`. The v4 theme (`@import "@nexub/tokens/tailwind.css"`) now renders like the v3 preset in two places where it did not:
    - `max-w-sm` … `max-w-2xl` are Tailwind's own scale again (24rem … 42rem). Before, they picked up the Nexub `--container-*` layout tokens of the same name and rendered much wider. `max-w-container-*` still map to the tokens.
    - `text-xs` … `text-4xl` keep v3's line-height lengths (`text-sm` = 1.25rem) instead of v4's unitless ratios, so components nested in `text-sm` (a badge in a table cell, for example) keep their height.
  - `@nexub/themes`: `base.css` gives buttons the pointer cursor that Tailwind 3's preflight set and Tailwind 4's no longer does. It has zero specificity, so `cursor-*` utilities still win.
  - `@nexub/react`: `Pagination` page buttons set `tabular-nums` themselves. The nav already asked for tabular figures, but on Tailwind 3 the buttons never inherited them; on Tailwind 4 they did. Both now show tabular figures.
  - The docs site and Storybook are now built with Tailwind 4. Getting Started documents both setups, including importing the theme CSS into the `base` layer on v4.

## 2.2.0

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

## 2.0.0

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

## 1.5.1

## 1.5.0

## 1.4.0

### Minor Changes

- 275c4a0: Calm Depth foundations (design refresh Phase 1).
  - **Color roles**: generated tonal palettes (`--color-palette-<name>-<tone>`) and M3-style roles (`--color-primary`, `--color-on-primary`, `--color-*-container`, `--color-surface-container-{lowest…highest}`, `--color-on-surface(-variant|-muted)`, `--color-outline(-variant)`, `--color-inverse-*`, brand `--color-tertiary*`) in the new `@nexub/tokens/css/roles`, imported by `@nexub/themes/base`. Roles use `light-dark()`, so dark mode follows `color-scheme` at any depth; `data-contrast="high"` (or `prefers-contrast: more`) selects high-contrast tones. Every pair is WCAG 2.2 AA by construction and by test.
  - **Legacy names keep working**: `--color-bg-*`, `--color-text-*`, `--color-border-*`, `--color-semantic-*`, `--color-fill-*` now alias the roles. Visible changes: brand-tinted neutrals, a deeper primary (`#0059c7`), and a focus ring and muted text that now meet contrast.
  - **Typography**: Inter (variable, optical sizes) is the UI face (`--font-family-sans`); Plus Jakarta Sans moves to `--font-family-display` and headings. New role scale `--type-{display,headline,title,body,label}-{lg,md,sm}-*` (Tailwind `text-display-lg` …).
  - **Shape / elevation / state**: `--shape-{control,field,container,overlay,tooltip,min}`, `--elevation-{0..3}`, `--state-{hover,focus,pressed,dragged,disabled-*}`, plus `.nx-state-layer` and `.nx-press` utilities.
  - **Motion**: spring easings `--motion-spring-{spatial,effects,expressive}-{fast,default,slow}-{easing,duration}` (CSS `linear()`); Accordion/Collapsible height animation now works.
  - **Density**: `data-density="compact"` shifts `--size-control-*` one step down (Tailwind `h-control-md`).
  - Focus ring is one 3px outline (offset 2px) that follows the element's shape.

  Requires `light-dark()` (Baseline 2024: Chrome 123, Safari 17.5, Firefox 120).

- 8ee088d: Calm Depth surfaces & overlays (design refresh Phase 4). Props are unchanged.
  - **New role `--color-surface-elevated`** for floating layers: white in light, lighter than the page in dark. `--color-bg-raised` and `--color-surface-raised` now alias it; before, they were darker than the page in dark mode.
  - **Overlays** (Dialog, AlertDialog, CommandPalette, Drawer): 24px shape, the elevated surface, elevation 3, a 40% scrim, and spring enter/exit. AlertDialog's Action and Cancel are now real `Button` styles (destructive / outlined).
  - **Floating surfaces** (Popover, HoverCard, DropdownMenu, ContextMenu, Menubar, Select, NavigationMenu): 16px shape, elevation 2, and menu items with a concentric 10px radius, an on-surface state layer and explicit disabled text.
  - **Tooltip**: inverse surface on its own z-tier (`--z-tooltip`), so it no longer sits on the popover tier, and it now flips correctly in dark mode.
  - **Toast / Toaster**: an inverse-surface snackbar with an `inverse-primary` action.
  - **Card**: the elevated surface plus a soft alpha hairline. Shadows only for `surface` and `interactive`; `interactive` uses the state layer and a spring lift.
  - **Navigation**: TopNav and NavigationMenu items are capsules with state layers. The Sidebar is a tonal panel without a divider, and its active item is a secondary-container pill instead of a solid brand fill.
  - **AppHeader**: a glass header's account menu offers the glass intensity dial (Clear / Balanced / Tinted / Solid).

## 1.3.0

## 1.2.0

### Minor Changes

- d296fe3: **Branding: the official Nexub mark in `Logo`.**
  - `NexubMark` (`@nexub/icons`) now draws the official Nexub mark (the purple-blue ribbon), taken from the master SVG without redrawing. It replaces the placeholder "B". New `variant` prop: `"mono"` (default, `currentColor`, as before) or `"color"`. Each instance gets its own gradient ids, so several marks on one page don't clash.
  - `Logo` gets `mark="color" | "mono"` (default `"color"`) and `product?: string`. With `product`, it renders the mark, "nexub", a subtle separator and the product name in muted text at the wordmark's size, e.g. `<Logo product="Command Hub" />`. The accessible name becomes "Nexub Command Hub".
  - `Logo` `variant="icon"` is the new name for the mark-only variant. `variant="mark"` still works. `Logo` now has `role="img"`, so its name is announced.
  - The mark is sized by height at its real 78:56 ratio (it used to sit in a square box).
  - `@nexub/tokens`: 47 new brand tokens, `--color-brand-mark-1` … `--color-brand-mark-47` (Tailwind `brand-mark-*`), holding the mark's gradient colours. `Logo` and `NexubMark` contain no hex values.

## 1.1.0

### Minor Changes

- 8814123: Plus Jakarta Sans is now the Nexub DS typeface.
  - `@nexub/tokens`: `--font-family-sans` (and the Tailwind `font-sans` utility) is now `'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif`. The Devanagari and Tamil stacks fall back to it. Previously the stack named Geist, which was never loaded, so apps rendered the system font.
  - `@nexub/themes/base` self-hosts the font via `@fontsource-variable/plus-jakarta-sans` (OFL-1.1). It provides variable weights 200–800, normal and italic, and `font-display: swap`. Subsets load on demand by `unicode-range`. Any app importing `@nexub/themes/base` gets the font with no extra setup and no third-party font request.
  - `base.css` makes `button`, `input`, `select` and `textarea` inherit the font, so form controls match even without Tailwind's preflight.

- 50236f4: ESM-only packages, working tree-shaking, and RSC-safe builds.
  - **Breaking:** `@nexub/react`, `@nexub/patterns` and `@nexub/icons` ship ESM only (CJS builds removed). `@nexub/tokens` exports gain a `default` condition, so `require('@nexub/tokens/tailwind')` now works on Node ≥20.19.
  - `@nexub/react` and `@nexub/patterns` are built per component and every output file starts with `'use client'`, so they import cleanly from Next.js Server Components. A single-component import drops from ~130 KB gz to ~6–9 KB gz.
  - `@nexub/icons`: unused icons are now tree-shaken (one icon ≈1 KB gz, was ≈10 KB).
  - The Tailwind preset now registers `tailwindcss-animate`, so component enter/exit animations actually render. `tailwindcss` is an optional peer of `@nexub/tokens`.
  - `@nexub/themes`: dark mode is no longer forced when `data-theme` is absent; with no attribute the OS preference decides.
  - **Breaking:** `ThemeProvider` drops the `attribute` prop (`class` mode never matched the theme CSS). `system` mode now removes `data-theme` instead of setting it, and the provider no longer causes hydration mismatches. `useMediaQuery` starts `false` on first render.

- 7d8ed02: Lighter packages and cleaner dependencies.
  - `@nexub/icons`: add `Camera` and `Layers`. Drop the unused `@radix-ui/react-slot` dependency.
  - **Breaking:** `@nexub/tokens`: remove the empty `./css/light` and `./css/dark` stub exports; use `@nexub/themes/light` and `/dark`. Stop shipping source maps that pointed at unpublished `src/`.
  - **Breaking:** `@nexub/react`: `@nexub/tokens` moves from a dependency to a peer dependency (install it alongside). It was only used for CSS variables and the Tailwind preset, never imported from JS.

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

## 1.0.0
