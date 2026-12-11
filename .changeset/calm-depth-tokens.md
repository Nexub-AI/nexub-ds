---
'@nexub/tokens': major
---

**13.0 Calm Depth: new light and dark colours.** Role names stay; values change, so every app gets the new look on update.

- **Light:** the page (`surface`) is one step toned (#f5f6f8) and cards (`surface-container-low`) are white, so content separates by tone, not borders. Before, cards were a step *darker* than the page.
- **Dark ("Graphite"):** a neutral grey ramp with clear layers (page #18191b, cards #222325, fields #2d2e30, hover #343537, selected nav #3c3d40) instead of near-black.
- **Primary:** a clear blue (#0b66d6 light, #1a6fe1 dark) with **white text in both schemes**; before it was indigo, and pastel with dark text in dark. Greys move from warm to a faint cool grey.
- **New roles:** `primary-text` (primary as text or an icon on a surface; use it for links: the dark primary fill is only 3.3:1 as text on a card), `selected` (a selected list row).
- **New tokens:** the person palette (`--color-person-{1..8}-container`, `--color-on-person-{1..8}-container`, `--color-person-{1..8}`, also `color.people` in `@nexub/tokens/native` and `dist/json/people.json`), `--color-online`, `--color-like`, `--color-bubble-out`, `--color-ring-new`, `--color-edge` (`color.status` natively) and `--elevation-0-5` (Tailwind `shadow-elevation-0-5`).
- Seed theming (`createSeedTheme`) follows the new primary tones and returns `--color-primary-text`.

**Migrating:** text that used `var(--color-primary)` (or `text-primary`) on a surface should use `--color-primary-text`. Cards placed on `surface` instead of `surface-container-low` will no longer stand out in light. Hard-coded greys won't follow the new ramp: search for `#`, `rgb(`, `--color-neutral-*`, `--color-bg-*` and `--color-border-*`.
