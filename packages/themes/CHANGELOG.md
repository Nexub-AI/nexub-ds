# @nexub/themes

## 13.3.0

### Patch Changes

- @nexub/tokens@13.3.0

## 13.2.0

### Patch Changes

- Updated dependencies [6961429]
  - @nexub/tokens@13.2.0

## 13.1.0

### Patch Changes

- Updated dependencies [4af5b91]
  - @nexub/tokens@13.1.0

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

### Minor Changes

- c54be2d: **13.0 Calm Depth: new app icon tiles, and the Assist app.**

  - **Dark tiles** are graphite (a vertical #3c3d40 → #1d1e20 gradient, matching the new dark surface ramp) instead of near-black, with a white line glyph instead of violet. The violet halo is gone; the soft sheen and thin light edge stay.
  - **Light tiles** draw the glyph in the new blue primary (#0b66d6) on white instead of violet.
  - **Hub tile** (`app-icon.svg`, `app-icon-light.svg`, `favicon.ico`, `mobile/nexub-*`) shows the Nexub mark in its own brand colours on both tiles.
  - iOS and Android icons and the favicon are regenerated from the same sources; Android monochrome icons are unchanged.
  - **New: Assist** (`assist`), Nexub's support-ticket app: `app-icon-assist.svg`, `-light.svg`, `-192.png`, `-512.png` and `mobile/assist-*`. `assist` is also a new app key in the `os` division (`data-product="assist"`, `PRODUCT_KEYS`, `@nexub/themes/products`, native `color.spot.assist`).

  **Migrating:** nothing to change in code. If an app copies the brand files at build time, it gets the new tiles on update; check any screenshot or store listing that shows the old violet icons.

### Patch Changes

- Updated dependencies [c54be2d]
- Updated dependencies [1761679]
  - @nexub/tokens@13.0.0

## 12.10.2

### Patch Changes

- @nexub/tokens@12.10.2

## 12.10.1

### Patch Changes

- @nexub/tokens@12.10.1

## 12.10.0

### Patch Changes

- @nexub/tokens@12.10.0

## 12.9.0

### Patch Changes

- @nexub/tokens@12.9.0

## 12.8.0

### Patch Changes

- Updated dependencies [eb4c186]
  - @nexub/tokens@12.8.0

## 12.7.0

### Minor Changes

- d0f305c: Smaller published files, with no change to any style, value or component:

  - `@nexub/themes`: the exports now point at `dist/`, a copy of `src/` without comments (src/ is still published, comments included). The same import paths work; `@nexub/themes/core` is 31% smaller gzipped, `@nexub/themes/base` 32%.
  - `@nexub/tokens`: `css` drops the per-token description comments (they stay in `dist/json`), and the JavaScript token objects ship on one line. Same variables and values.
  - `@nexub/react-native`: `lib/` is compiled without comments or indentation; source maps still point at `src/`, which keeps every comment. The main entry is 30% smaller gzipped.

### Patch Changes

- Updated dependencies [b3450fe]
- Updated dependencies [d0f305c]
- Updated dependencies [ca33f98]
  - @nexub/tokens@12.7.0

## 12.6.0

### Patch Changes

- Updated dependencies [d5dd83a]
- Updated dependencies [0f3c2d9]
  - @nexub/tokens@12.6.0

## 12.5.0

### Patch Changes

- @nexub/tokens@12.5.0

## 12.4.0

### Patch Changes

- @nexub/tokens@12.4.0

## 12.3.0

### Minor Changes

- c9a48cb: Motion presets by intent: `enter`, `exit`, `emphasis`, `success` and `attention`, each an alias of a spring token. `@nexub/tokens` adds `--motion-preset-<intent>-easing` / `-duration`, Tailwind `ease-<intent>` / `duration-<intent>`, `tokens.motion.preset` and `native.motion.preset`.
  `@nexub/themes` adds utility classes `nx-motion-enter`, `nx-motion-exit`, `nx-motion-emphasis`, `nx-motion-success` and `nx-motion-attention` (part `motion-presets`); under `prefers-reduced-motion` enter and exit land at once and the rest don't move. Overlays, the shake, the count tick, the success check and the signature Switch thumb now read their preset (same springs, no visible change).
  `@nexub/react`: Switch and Toast now use the matching presets (same springs, no visible change).
  `@nexub/react-native` adds `nxPreset(intent)` (a `withSpring` config that follows Reduce Motion), the `MotionPreset` type, a `success` haptic token and `presetHaptic` (emphasis → selection, success → success, attention → warning). New opt-in `haptic` on `Banner` and on `toast({ … })` plays the tone's haptic (success, warning, or the error haptic for danger), off by default and silent when the user turned haptics off or the platform has none. Toast and Dialog springs now read `nxPreset('enter' | 'exit')` (same values).

### Patch Changes

- Updated dependencies [c9a48cb]
  - @nexub/tokens@12.3.0

## 12.2.0

### Patch Changes

- @nexub/tokens@12.2.0

## 12.1.0

### Minor Changes

- b3bc381: 12.1 Performance: load only the CSS your components use (opt-in). Guide: `/getting-started/css-size`.

  - **`@nexub/themes/base-lean` and `/core-lean`:** `base` and `core` without the CSS of particular components (drawer, charts, Aurora, Celebrate, dialog surfaces, sheet, reorder and 16 more). Each of those is now `@nexub/themes/parts/<name>.css`. `base` and `core` still load every part, in a new order: global rules first, then the parts. Nothing else changes for apps that keep them.
  - **`nexub-usage --css <file>`** (`@nexub/tokens`): writes the parts and the `@source` lines for the components an app imports from `@nexub/react`, `@nexub/patterns` and `@nexub/marketing`, following each one to the files it uses. `--check` fails CI when the file is stale.
  - **`nexub-usage --prune <css> --js <code>`:** after the build, removes the Nexub custom properties that no stylesheet or script names. Only Nexub's own properties, never the app's.
  - **`dist/css-manifest.json`** in `@nexub/react`, `@nexub/patterns` and `@nexub/marketing` (exported as `./css-manifest.json`): what `--css` reads.
  - A typical page (15 components) goes from 43.5 kB to 21.2 kB gzip. CI checks it stays under 21.9 kB (`pnpm check:css-page`).

### Patch Changes

- Updated dependencies [b3bc381]
  - @nexub/tokens@12.1.0

## 12.0.0

### Patch Changes

- @nexub/tokens@12.0.0

## 11.9.0

### Patch Changes

- Updated dependencies [ed69a75]
  - @nexub/tokens@11.9.0

## 11.8.0

### Patch Changes

- @nexub/tokens@11.8.0

## 11.7.0

### Patch Changes

- @nexub/tokens@11.7.0

## 11.6.0

### Patch Changes

- @nexub/tokens@11.6.0

## 11.5.0

### Patch Changes

- Updated dependencies [826dba3]
  - @nexub/tokens@11.5.0

## 11.4.0

### Patch Changes

- Updated dependencies [a628cc5]
  - @nexub/tokens@11.4.0

## 11.3.0

### Patch Changes

- @nexub/tokens@11.3.0

## 11.2.0

### Patch Changes

- @nexub/tokens@11.2.0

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

- @nexub/tokens@11.1.0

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

## 10.9.0

### Patch Changes

- Updated dependencies [c71bb65]
  - @nexub/tokens@10.9.0

## 10.8.0

### Patch Changes

- @nexub/tokens@10.8.0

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

- @nexub/tokens@10.7.0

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

- @nexub/tokens@10.6.0

## 10.5.1

### Patch Changes

- Updated dependencies [c60dbed]
  - @nexub/tokens@10.5.1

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

- @nexub/tokens@10.5.0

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

- Updated dependencies [12a5ea5]
  - @nexub/tokens@10.4.0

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
  - @nexub/tokens@10.3.0

## 10.2.0

### Minor Changes

- 1f80251: Two fixes.

  - **Icon and label spacing.** `SegmentedControl.Item`, `Tabs.Trigger` and `TopNav.Item` now put a 6px gap (`gap-1.5`) between an icon and its label, so apps no longer need `className="gap-1.5"`. Button, Badge, Chip, Toggle and FilterChip already had a gap.
  - **Vivid no longer paints RadioCard and CheckboxCard with its gradient.** The gradient rule for checked selection controls now skips the cards (`data-selectable-card`). A selected card shows a primary edge and a 6% primary tint, with readable text in Vivid, Glass and the default theme, light and dark.

### Patch Changes

- @nexub/tokens@10.2.0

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

### Patch Changes

- Updated dependencies [4e7fbf9]
- Updated dependencies [ca95534]
  - @nexub/tokens@10.1.0

## 10.0.0

### Patch Changes

- @nexub/tokens@10.0.0

## 9.9.1

### Patch Changes

- @nexub/tokens@9.9.1

## 9.9.0

### Patch Changes

- @nexub/tokens@9.9.0

## 9.8.0

### Patch Changes

- @nexub/tokens@9.8.0

## 9.7.0

### Patch Changes

- @nexub/tokens@9.7.0

## 9.6.0

### Patch Changes

- @nexub/tokens@9.6.0

## 9.5.0

### Patch Changes

- @nexub/tokens@9.5.0

## 9.4.0

### Patch Changes

- @nexub/tokens@9.4.0

## 9.3.0

### Patch Changes

- @nexub/tokens@9.3.0

## 9.2.0

### Patch Changes

- @nexub/tokens@9.2.0

## 9.1.0

### Patch Changes

- @nexub/tokens@9.1.0

## 9.0.0

### Patch Changes

- @nexub/tokens@9.0.0

## 8.9.0

### Patch Changes

- @nexub/tokens@8.9.0

## 8.8.0

### Patch Changes

- @nexub/tokens@8.8.0

## 8.7.0

### Patch Changes

- @nexub/tokens@8.7.0

## 8.6.0

### Patch Changes

- @nexub/tokens@8.6.0

## 8.5.0

### Patch Changes

- @nexub/tokens@8.5.0

## 8.4.0

### Patch Changes

- @nexub/tokens@8.4.0

## 8.3.0

### Patch Changes

- @nexub/tokens@8.3.0

## 8.2.0

### Patch Changes

- @nexub/tokens@8.2.0

## 8.1.0

### Patch Changes

- @nexub/tokens@8.1.0

## 8.0.0

### Minor Changes

- 70e0436: 8.0: new defaults. No new features. Every change below shipped as an opt-in in 7.x, and `npx nexub-migrate --rules changes-in-8` reports where your code is affected. See "Migrating to 8.0" in the docs.

  - **Signature is the default look.** Set `data-style="classic"` on `<html>` or any wrapper to keep the 7.x Material-derived look until 9.0; `data-style="signature"` inside a classic wrapper switches back. React Native: `NexubNativeProvider` defaults to `style="signature"` (`style="classic"` keeps 7.x).
  - **`scrollLock` defaults to `"class"`** on `Dialog.Root`, `AlertDialog.Root`, `Drawer.Root` / `Sheet.Root` and `CommandPalette`: no injected `<style>`, so it works under a strict CSP. It needs `@nexub/themes/base` (the `html.nexub-scroll-lock` rule). `scrollLock="style"` keeps Radix's lock.
  - **`safeHref` is strict by default,** and so is every Nexub link that uses it: only relative URLs, `#…`, http(s), `mailto:`, `tel:` and `sms:` render. `safeHref(url, { strict: false })` allows custom schemes again (script-capable schemes stay blocked).
  - **Removed: the legacy motion tokens** `--duration-{instant,fast,normal,slow,slower}` and `--ease-{linear,in,out,in-out,out-expo,spring}` (deprecated in 7.3). Use the spring tokens, e.g. `var(--motion-spring-effects-default-duration)` and `var(--motion-spring-effects-default-easing)`.
  - **Removed: the `easing` prop** on `Fade`, `Scale`, `Slide` and `Collapse` (deprecated in 7.3). `duration` rides the spring tokens.

### Patch Changes

- Updated dependencies [70e0436]
  - @nexub/tokens@8.0.0

## 7.9.0

### Minor Changes

- f36913e: 7.9: the Signature look (opt-in) and the 8.0 release candidate.

  - **New** `data-style="signature"` on `<html>` (or any subtree): the same contrast-guaranteed role engine with Nexub's own face. Neutral grey surfaces with a faint warm outline instead of lavender tints, 10px controls and fields with 16px cards, a primary seeded from the Nexub brand indigo, neutral-tinted tonal containers instead of pastels, tighter display tracking, tabular numerals in tables, and crisper hairline elevation. Chips, toggles, segmented controls and pill tabs stay full pills (`--shape-pill`). Every role pair is tested for WCAG AA in both styles.
  - Under Signature, `Switch` is a full-thumb switch; radio dots and checkbox ticks animate in on the springs.
  - React Native: `<NexubNativeProvider style="signature">`.
  - 8.0 RC: every 7.x deprecation is frozen with its removal version; `nexub-migrate --rules changes-in-8` reports what 8.0 changes in your code; **new** docs page "Migrating to 8.0". In 8.0 Signature becomes the default (`data-style="classic"` keeps today's look), `scrollLock="class"` and strict `safeHref` become the defaults, and the legacy motion tokens and `easing` prop are removed.

### Patch Changes

- Updated dependencies [f36913e]
  - @nexub/tokens@7.9.0

## 7.8.0

### Patch Changes

- @nexub/tokens@7.8.0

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

- @nexub/tokens@7.7.0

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

- @nexub/tokens@7.6.0

## 7.5.0

### Patch Changes

- @nexub/tokens@7.5.0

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

- @nexub/tokens@7.4.0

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

- Updated dependencies [fe8c22b]
  - @nexub/tokens@7.3.0

## 7.2.0

### Patch Changes

- @nexub/tokens@7.2.0

## 7.1.0

### Patch Changes

- @nexub/tokens@7.1.0

## 7.0.1

### Patch Changes

- 3e959a7: Security and bug fixes.

  - `PasswordInput`: revealed text no longer reaches browser spellcheck, autocorrect or autocapitalize (`spellCheck={false}`, `autoCorrect="off"`, `autoCapitalize="off"`, which can't be overridden). `autoComplete` now defaults to `current-password`; pass `autoComplete="new-password"` on sign-up forms.
  - `Progress`: leaving out `value` now renders the indeterminate state as intended (no `aria-valuenow`, a sliding segment). Previously `value` defaulted to 0, so indeterminate never showed. `value={0}` is unchanged.
  - @nexub/tokens@7.0.1

## 7.0.0

### Patch Changes

- Updated dependencies [d13580c]
  - @nexub/tokens@7.0.0

## 6.9.0

### Patch Changes

- Updated dependencies [88329d9]
  - @nexub/tokens@6.9.0

## 6.8.0

### Patch Changes

- @nexub/tokens@6.8.0

## 6.7.0

### Patch Changes

- @nexub/tokens@6.7.0

## 6.6.0

### Patch Changes

- @nexub/tokens@6.6.0

## 6.5.0

### Patch Changes

- @nexub/tokens@6.5.0

## 6.4.0

### Patch Changes

- @nexub/tokens@6.4.0

## 6.3.0

### Patch Changes

- @nexub/tokens@6.3.0

## 6.2.0

### Patch Changes

- @nexub/tokens@6.2.0

## 6.1.0

### Patch Changes

- @nexub/tokens@6.1.0

## 6.0.0

### Patch Changes

- @nexub/tokens@6.0.0

## 5.9.0

### Patch Changes

- Updated dependencies [c11f400]
  - @nexub/tokens@5.9.0

## 5.8.0

### Patch Changes

- @nexub/tokens@5.8.0

## 5.7.0

### Patch Changes

- @nexub/tokens@5.7.0

## 5.6.0

### Patch Changes

- @nexub/tokens@5.6.0

## 5.5.0

### Patch Changes

- @nexub/tokens@5.5.0

## 5.4.0

### Patch Changes

- @nexub/tokens@5.4.0

## 5.3.0

### Patch Changes

- @nexub/tokens@5.3.0

## 5.2.0

### Patch Changes

- @nexub/tokens@5.2.0

## 5.1.0

### Patch Changes

- @nexub/tokens@5.1.0

## 5.0.1

### Patch Changes

- @nexub/tokens@5.0.1

## 5.0.0

### Minor Changes

- 539443c: 5.0: Vivid by default, React 19.

  - **Vivid is the default expression.** `ThemeProvider` sets `data-expression="vivid"` on `<html>` when the app has not set one. Import `@nexub/themes/vivid` to see it. Keep the 4.x look with `data-expression="calm"` on `<html>` or `<ThemeProvider defaultExpression="calm">`. Calm stays fully supported.
  - **React 19 required.** `react` and `react-dom` peers are now `>=19 <20` in `@nexub/react`, `@nexub/patterns` and `@nexub/marketing`.
  - The 4.9 development warnings are removed. No component API changes. See /getting-started/migrating-to-5.

### Patch Changes

- @nexub/tokens@5.0.0

## 4.9.0

### Minor Changes

- 36e3ece: 5.0 release candidate. The API is frozen until 5.0, which changes only what this release warns about.

  - **Vivid becomes the default in 5.0** for apps that do not set `data-expression`. `data-expression="calm"` is now an explicit value: set it on `<html>` to keep today's look after 5.0. `ThemeProvider` warns once in development when no `data-expression` is set.
  - **React 18 support is deprecated;** 5.0 requires React 19. `ThemeProvider` warns once in development on React 18.
  - New guide: Getting started → Migrating to 5.0.

### Patch Changes

- @nexub/tokens@4.9.0

## 4.8.0

### Patch Changes

- @nexub/tokens@4.8.0

## 4.7.0

### Patch Changes

- @nexub/tokens@4.7.0

## 4.6.0

### Minor Changes

- be4e1b5: Shape, Glass 3.0 and interactive legends.

  - **Squircle corners:** `data-shape="squircle"` on any area gives its rounded corners the continuous, Apple-style curve where CSS `corner-shape` is supported; other browsers keep normal round corners.
  - **Glass 3.0 edge:** a specular rim that catches light like a lens. On by default for glass surfaces under `data-expression="vivid"`; anywhere else add `nx-glass-edge`. Off for reduced transparency and forced colours.
  - **`ChartToggle`:** wraps any chart with a legend whose entries are toggle buttons (`aria-pressed`). Colours stay stable as series hide, and the last series always stays on.

### Patch Changes

- @nexub/tokens@4.6.0

## 4.5.0

### Patch Changes

- @nexub/tokens@4.5.0

## 4.4.0

### Minor Changes

- 4738403: Page and state transitions.

  - **`SharedElement`**: gives its child a `view-transition-name` (through the CSSOM, so CSP-safe). Wrap the same thing on both sides, say a list avatar and the detail avatar, run the change in `startViewTransition()`, and the browser morphs one into the other.
  - **`ScrollProgress`**: a thin bar along the top that fills as the page scrolls, driven by a CSS scroll timeline. No JavaScript, server component, the Vivid gradient under `data-expression="vivid"`. Hidden where unsupported and under reduced motion.
  - **`FloatingInput`**: the label sits inside the empty field and floats above the value on focus or input. Pure CSS, server-safe, and the label stays a real `<label>`.

### Patch Changes

- @nexub/tokens@4.4.0

## 4.3.0

### Minor Changes

- f2ee0a3: Micro-interactions.

  - **`Card effect="tilt"`**: the card leans toward the pointer in 3D while the sheen catches the light.
  - **`Button magnetic`**: the button drifts a few pixels toward the pointer. For one key action per screen.
  - **`Celebrate`**: a short confetti burst in the chart palette for a real win (first payment, onboarding done). Decorative, so announce the win in text too.
  - **Pure CSS details:** the Switch thumb stretches toward where it is going while pressed; a field shakes once when it becomes invalid (`aria-invalid`); the focus ring on controls pops out instead of appearing.
  - Pointer effects run only with a fine pointer; everything is off under reduced motion. Pointer positions go through the CSSOM, so it all stays strict-CSP safe.

### Patch Changes

- @nexub/tokens@4.3.0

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

- @nexub/tokens@4.2.0

## 4.1.0

### Minor Changes

- f808dce: Quality first: full test coverage and interactive charts.

  - **Every component is now covered by the automated accessibility run.** The 24 components and marketing sections that had no Storybook story (the charts, MoneyInput, NavigationRail, Sheet, SplitButton, Float, Marquee, Reveal and every `@nexub/marketing` section) now have one, so axe-core (WCAG 2.2 A/AA, light and dark) and the screenshot suite run on them on every change. `@nexub/react/accessibility.json` reports 116 of 116 components covered.
  - **Charts: negative values.** `BarChart` and `LineChart` take values below zero: the axis spans zero, a zero line is drawn, and bars grow up or down from it (stacked bars stack positives and negatives separately). New `niceDomain(values)` helper.
  - **Charts: hover tooltip.** Hovering a category highlights it and shows every series value, built from CSS over the plot, so the charts stay server components with no JavaScript and no style attributes. Screen readers keep the data table.
  - **Charts: draw-in.** Bars grow from the zero line and lines reveal left to right on first paint (`.nx-chart-bar`, `.nx-chart-line` in `@nexub/themes`), off under reduced motion.
  - **MarketingNav accessibility (WCAG 2.5.3 Label in Name).** The logo link no longer overrides its name with "Home"; it takes the logo's own name ("Nexub"), so it matches the visible wordmark. `logoLabel` still overrides it. The country switcher's name now starts with the visible code ("SG, Choose country: Singapore").

### Patch Changes

- @nexub/tokens@4.1.0

## 4.0.0

### Patch Changes

- Updated dependencies [82df5ba]
  - @nexub/tokens@4.0.0

## 3.9.0

### Patch Changes

- Updated dependencies [474744c]
  - @nexub/tokens@3.9.0

## 3.8.0

### Patch Changes

- @nexub/tokens@3.8.0

## 3.7.0

### Patch Changes

- Updated dependencies [b1bf182]
  - @nexub/tokens@3.7.0

## 3.6.0

### Patch Changes

- Updated dependencies [11c151d]
  - @nexub/tokens@3.6.0

## 3.5.0

### Patch Changes

- Updated dependencies [147da58]
  - @nexub/tokens@3.5.0

## 3.4.0

### Patch Changes

- @nexub/tokens@3.4.0

## 3.3.0

### Patch Changes

- Updated dependencies [6a0521b]
  - @nexub/tokens@3.3.0

## 3.2.0

### Patch Changes

- @nexub/tokens@3.2.0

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

- Updated dependencies [9bf12bc]
  - @nexub/tokens@3.1.0

## 3.0.0

### Minor Changes

- 1ea35c1: **Breaking:** the legacy colour names are removed. These are the 57 names `nexub-migrate`'s `legacy-tokens` rule rewrites (`--color-text-primary`, `--color-bg-default`, `--color-success-500`, `--color-semantic-*` …) and the 9 color-mix border aliases (`--color-success-border`, `--color-semantic-success-border` …).
  - `@nexub/themes` drops their aliases from `base.css` and `light.css`.
  - `@nexub/tokens` drops the old static values behind 35 of them: the `color.bg`, `color.border` and `color.semantic` groups, and `color.text` and `color.surface` apart from `text.disabled` and `surface.warm`. They disappear from the CSS variables, the Tailwind preset and `tailwind.css` utilities (`bg-bg-default`, `text-text-primary` …), the JS tokens and `tokens.json`. Without the themes' aliases they would have fallen back to light-only hex values, so removing them is the safer break.
  - Use the Calm Depth roles; `npx nexub-migrate src --write` moves CSS and class strings over.
  - `--color-ring-default`, `--color-ring-offset` and `--color-accent-500` stay, because brand themes override them.
  - `@nexub/themes/light` stays importable.
  - `@nexub/tokens/native` is unchanged, since it only ever carried roles.

  **Breaking:** `html` now has `font-size: 100%` instead of `16px`, so the rem tokens follow the user's browser font size. Nothing moves at the browser default.

### Patch Changes

- Updated dependencies [1ea35c1]
- Updated dependencies [1ea35c1]
  - @nexub/tokens@3.0.0

## 2.9.0

### Patch Changes

- Updated dependencies [872350c]
  - @nexub/tokens@2.9.0

## 2.8.0

### Patch Changes

- @nexub/tokens@2.8.0

## 2.7.0

### Patch Changes

- Updated dependencies [3ca7a3f]
  - @nexub/tokens@2.7.0

## 2.6.0

### Patch Changes

- Updated dependencies [ba4b800]
  - @nexub/tokens@2.6.0

## 2.5.0

### Patch Changes

- @nexub/tokens@2.5.0

## 2.4.0

### Patch Changes

- @nexub/tokens@2.4.0

## 2.3.1

### Patch Changes

- c67c72a: Published with npm trusted publishing (OIDC) from the `Nexub-AI/nexub-ds` release workflow, so every version now carries npm provenance: you can check on npmjs.com that it was built from this repository's source. No code changes.
- Updated dependencies [c67c72a]
  - @nexub/tokens@2.3.1

## 2.3.0

### Patch Changes

- 23d164c: Tailwind CSS 4 support. Consumers on Tailwind 3 are unaffected: keep using the `@nexub/tokens/tailwind` preset.

  - `@nexub/tokens`: the optional `tailwindcss` peer now accepts `^3.0.0 || ^4.0.0`. The v4 theme (`@import "@nexub/tokens/tailwind.css"`) now renders like the v3 preset in two places where it did not:
    - `max-w-sm` … `max-w-2xl` are Tailwind's own scale again (24rem … 42rem). Before, they picked up the Nexub `--container-*` layout tokens of the same name and rendered much wider. `max-w-container-*` still map to the tokens.
    - `text-xs` … `text-4xl` keep v3's line-height lengths (`text-sm` = 1.25rem) instead of v4's unitless ratios, so components nested in `text-sm` (a badge in a table cell, for example) keep their height.
  - `@nexub/themes`: `base.css` gives buttons the pointer cursor that Tailwind 3's preflight set and Tailwind 4's no longer does. It has zero specificity, so `cursor-*` utilities still win.
  - `@nexub/react`: `Pagination` page buttons set `tabular-nums` themselves. The nav already asked for tabular figures, but on Tailwind 3 the buttons never inherited them; on Tailwind 4 they did. Both now show tabular figures.
  - The docs site and Storybook are now built with Tailwind 4. Getting Started documents both setups, including importing the theme CSS into the `base` layer on v4.

- Updated dependencies [23d164c]
  - @nexub/tokens@2.3.0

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

- @nexub/tokens@2.2.0

## 2.1.0

### Patch Changes

- Updated dependencies [736b9a5]
  - @nexub/tokens@2.1.0

## 2.0.0

### Patch Changes

- @nexub/tokens@2.0.0

## 1.9.0

### Minor Changes

- 842ab9c: 1.9.0 — foundations (ENHANCEMENTS_PLAN.md release tracker).

  - **Brand theming from a seed colour.** `ThemeProvider seed="#e4572e"` (and `seedTarget="tertiary"` for a product brand) regenerates the accent roles at runtime with the same HCT tone table as the built-in themes, so contrast pairs stay AA in light, dark and every contrast level. The colour maths loads lazily, only when `seed` is set, and is applied through the CSSOM (strict-CSP safe). For SSR, `createSeedTheme()` / `createSeedThemeCss()` from the new `@nexub/tokens/seed` entry give the same values as data or CSS.
  - **Tailwind v4.** `@import "@nexub/tokens/tailwind.css"` after `@import "tailwindcss"` gives v4 apps the same utilities as the v3 preset (colour roles, shapes, elevation, type roles, spring timings, spacing), generated from the same token data and tested against Tailwind 4.3. The v3 preset is unchanged.

### Patch Changes

- Updated dependencies [842ab9c]
  - @nexub/tokens@1.9.0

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

- Updated dependencies [2e931b7]
  - @nexub/tokens@1.8.0

## 1.7.0

### Minor Changes

- 839c92c: 1.7.0 — hardening (ENHANCEMENTS_PLAN.md release tracker).

  - **Date pickers follow the reader.** `DatePicker` / `DateRangePicker` take a date-fns `locale` (or `NexubProvider dateLocale`) for month and weekday names, week start and the trigger format, follow `dir` (arrows and range bands flip in RTL), and their calendar labels are translatable messages.
  - **FileUpload** is a native `<label>` around the file input: one control with the visible text as its name (no nested buttons), keyboard and click open the picker natively, and file sizes format with `Intl` in the active locale.
  - **Accessibility fixes found by automated checks over every story:** a nameless `Avatar` is decorative (`aria-hidden`) instead of an unnamed image; `ScrollArea` viewports are keyboard-scrollable; `ActivityFeed` is a plain list (its `feed` role broke list semantics); the `NotificationItem` unread dot has an image role.
  - `Toast.Root` follows the finger when swiped, and toasts swipe toward the inline end in RTL.
  - Releases publish with npm trusted publishing only — no long-lived npm token.

### Patch Changes

- Updated dependencies [839c92c]
  - @nexub/tokens@1.7.0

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

### Patch Changes

- Updated dependencies [d42a650]
- Updated dependencies [28bced6]
- Updated dependencies [c57d385]
  - @nexub/tokens@1.6.0

## 1.5.1

### Patch Changes

- @nexub/tokens@1.5.1

## 1.5.0

### Patch Changes

- @nexub/tokens@1.5.0

## 1.4.0

### Minor Changes

- 15c47b5: **New pattern `AppHeader`**: the one top header every Nexub app shares. It is presentational; the app passes data and callbacks in.
  - Left to right: a `menu` slot (below `md`), the logo (`homeHref`, `onNavigate`), a centred search field (an icon below `md`) that opens a `CommandPalette`, the organization (`orgs`, `currentOrgId`, `onOrgChange`), a theme switch (`useTheme`, `showThemeSwitch`), the `AppLauncher` (`apps`) and an account menu (`user`, `accountHref`, `privacyHref`, `termsHref`, `onSignOut`, `accountMenuItems`).
  - Search takes static `searchItems` or an async `onSearch(query)` (debounced, with loading, empty and error states). Opens with ⌘K / Ctrl+K anywhere and "/" outside text fields.
  - Fixed to the top at the new `--app-header-height` variable (64px, in `@nexub/themes/base`) and followed by a spacer of that height, so pages, `AppShell.Body` and `SettingsLayout` start below it with no padding of their own.
  - `surface="glass"`; strict-CSP safe (class scroll lock, non-modal menus); fits at 375px, where the org switcher collapses to an icon.

  **`SettingsLayout`**: new `header` prop, `header={(menu) => <AppHeader menu={menu} … />}`, which replaces its top bar and hands the phone section-menu button to the AppHeader's menu slot. Its top bar and sticky sidebar now use `--app-header-height`.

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

- 14d2e1a: Glass 2.0 (design refresh Phase 3).
  - **Recipe**: the fill is the surface role at the dial's opacity (`color-mix`), so dark glass needs no separate values. `backdrop-filter` is `blur + saturate`, and the edge is a hairline with a top specular highlight and a bottom rim. Same `surface="glass"` API.
  - **Thickness** scales with size: buttons are thin (8px blur, elevation 1), bars and popovers regular (16px, elevation 2), dialogs and drawers thick (28px, elevation 3). Set `data-glass-thickness` to override.
  - **Intensity dial**: `ThemeProvider` gains `glass` / `setGlass` (`'clear' | 'balanced' | 'tinted' | 'off'`), persisted under `nexub-glass` and applied pre-paint by `ThemeScript`. It sets `data-glass` on `<html>`, and any ancestor can set it too.
  - **Variants**: `data-glass-tint="primary"` for the single emphasised action, and `data-glass-variant="clear"` over imagery only.
  - **Scroll edge**: `TopNav.Root` / `AppHeader` accept `scrollEdge="soft" | "hard"`. Soft dissolves content under the bar instead of showing a divider.
  - **Button `variant="glass"`** (thin glass).
  - **Fallbacks are solid** under `prefers-reduced-transparency`, `prefers-contrast: more` (plus a 2px outline), `forced-colors`, `data-glass="off"`, and in browsers without `backdrop-filter`.

- c0fe350: Fix the colour `<NexubMark>` (and `<Logo>`, `AppHeader`, `SettingsLayout`) rendering black on server-rendered pages with a strict Content-Security-Policy. Its gradient stops now use `nxm-*` classes from `@nexub/themes/base` instead of inline `style` attributes, so make sure `base.css` is imported.

### Patch Changes

- Updated dependencies [275c4a0]
- Updated dependencies [8ee088d]
  - @nexub/tokens@1.4.0

## 1.3.0

### Minor Changes

- d907d10: **Strict CSP: `Sheet` / `Drawer` can lock scroll without an injected `<style>`.**
  - New `scrollLock` prop on `Sheet.Root` / `Drawer.Root`: `"style"` (default, unchanged) or `"class"`. With `"class"`, page scroll is locked by the `nexub-scroll-lock` class from `@nexub/themes/base` on `<html>` (keeping the scrollbar's space, so nothing shifts) instead of Radix's injected `<style>` tag, which `style-src 'self'` blocks. The sheet stays modal: focus trap, hidden background for screen readers, Escape and outside-click still work.
  - `SettingsLayout`'s phone menu uses `scrollLock="class"`, so it opens under a strict CSP with no console error and the page behind is locked.
  - `@nexub/themes/base` also ships Radix's scrollbar-hiding rule for `ScrollArea` and `Select` viewports, so they look right when a strict CSP blocks Radix's `<style>` tag.
  - New docs page, Getting Started → Strict CSP: which components are CSP-safe and how to use the others.
- d907d10: **Fonts work under `font-src 'self'` with default Vite settings.** `@nexub/themes/base` now loads Plus Jakarta Sans from its own `fonts.css`, which only references font files over 8 KB, so Vite (4 KB) and webpack (8 KB) emit them as files instead of inlining `data:` URLs. The one subset left out, cyrillic-ext (≈1.7 KB, a few rare glyphs such as ₴), falls back to the system font. Apps can remove `build.assetsInlineLimit: 0`. The Strict CSP docs page has a Vite setting that never inlines fonts, and shows how to use the system font instead. `@fontsource-variable/plus-jakarta-sans` is no longer a runtime dependency.

### Patch Changes

- @nexub/tokens@1.3.0

## 1.2.0

### Minor Changes

- d296fe3: **CSP: `@nexub/react` no longer injects a `<style>` tag on load.** The Drawer library (vaul) added one as soon as `@nexub/react` was imported, even with no Drawer on the page, which strict Content-Security-Policy pages block. vaul is now bundled into `@nexub/react` with that call removed, and its styles ship in `@nexub/themes/base` instead. Apps that import `@nexub/themes/base` (all of them) need no change, and a strict CSP no longer needs a hash for that style. The build fails if vaul's styles and `base.css` drift apart. `vaul` moves from dependencies to devDependencies.
- d296fe3: **Sheet / Drawer fixes.**
  - Left and right panels no longer scroll horizontally. vaul's over-drag strip (a `::after` 200% wide, past the panel edge) made the panel scrollable sideways once it scrolled at all. Side panels now clip x, which also lets long content scroll vertically with no extra classes. Apps can drop their `overflow-x-hidden` workaround.
  - `Sheet.Overlay` / `Drawer.Overlay` now has default styling (full-screen scrim). It used to render unstyled.
  - New `--color-overlay` token in `@nexub/themes/base` (`rgb(0 0 0 / 0.5)`). `Dialog`, `AlertDialog` and `CommandPalette` overlays use it instead of a hard-coded `bg-black/50`, with no visual change.

### Patch Changes

- Updated dependencies [d296fe3]
  - @nexub/tokens@1.2.0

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

### Patch Changes

- 7d8ed02: Lighter packages and cleaner dependencies.
  - `@nexub/icons`: add `Camera` and `Layers`. Drop the unused `@radix-ui/react-slot` dependency.
  - **Breaking:** `@nexub/tokens`: remove the empty `./css/light` and `./css/dark` stub exports; use `@nexub/themes/light` and `/dark`. Stop shipping source maps that pointed at unpublished `src/`.
  - **Breaking:** `@nexub/react`: `@nexub/tokens` moves from a dependency to a peer dependency (install it alongside). It was only used for CSS variables and the Tailwind preset, never imported from JS.

- Updated dependencies [8814123]
- Updated dependencies [50236f4]
- Updated dependencies [0a71d8d]
- Updated dependencies [7d8ed02]
  - @nexub/tokens@1.1.0

## 1.0.0

### Minor Changes

- 099ed36: Add the Liquid Glass material layer.
  - `@nexub/themes/glass` — a translucent material, orthogonal to light/dark, with a backdrop blur, hairline border, specular highlight, and a solid fallback under `prefers-reduced-transparency` / `prefers-contrast`.
  - `surface="glass"` on Card, Dialog, Popover, Drawer, and TopNav opts a surface into the material (defaults to `solid`, so existing usage is unchanged).
  - Fix: the `tone` prop now actually paints on Button, HelperText, and Label (previously a no-op).

### Patch Changes

- @nexub/tokens@1.0.0
