# RFC: 13.0 — Calm Depth

<!-- The text of the RFC (GOVERNANCE.md → RFC process). -->

## Decision

**Accepted** by the owner on 2026-12-10, the day it was written. The owner chose to ship 13.0.0 straight to `latest` the same day, so there was no 3-working-day comment period and no release candidate on `next`. The next Nexub sub-ecosystem apps go to market on this look.

The owner's answers, 2026-12-10:

1. **Scope:** the four "Calm Depth, warmed" prompts (person palette, surfaces and primary, components, vivid marketing-only), plus the brand icons and a new product, **Assist** (the support-ticket app).
2. **Brand icons:** dark tiles move to a graphite gradient with **white** glyphs, with no violet glow. Light tiles' glyphs move from violet to the new blue primary. The Nexub mark itself is unchanged.
3. **Release:** 13.0.0 goes to `latest` today.

This PR raises `APPROVED_MAJOR` to 13 (`scripts/release-version.mjs`), which lets one `major` changeset through, for 13.0.0.

## Problem

- **Light:** cards (`surface-container-low`, #f3f3f3) were a step *darker* than the page (#f9f9f9), so apps leaned on borders to separate content.
- **Dark:** near-black. Page #131313 and cards #1b1b1b barely differ.
- **The primary in dark was a pastel** (#bec2ff) with dark text, so every filled button looked disabled.
- **Product UI defaulted to the vivid expression:** `ThemeProvider` set `defaultExpression='vivid'`, which brings gradient fills, glow shadows and gradient rings.
- **People had no stable colour across apps**, and Avatar's status dot was clipped at every size.

## Proposal

**Tokens (role names stay; values change):**
- Light: a toned page (#f6f6f9) with white cards.
- Dark ("Graphite"): page #181a1c, cards #222426, fields #2d2e31, hover #333538, selected nav #3c3e41.
- Primary: blue (#0c66d6 light, #1f6ede dark) with white text in both schemes.
- Greys: a faint cool grey replaces the warm one.
- New roles: `primary-text` and `selected`.
- New tokens: the person palette (8 hues), `online`, `like`, `bubble-out`, `ring-new`, `edge`, `elevation-0-5`.
- Every pair is checked at WCAG 2.2 AA in light, dark, medium and high contrast, for every brand.

**Components (web and native):**
- `personHue(id)`.
- Avatar: `person` and `ring` props, plus the status-dot fix.
- MessageBubble rework.
- New ListRow and CountBadge.
- Calm Depth defaults for Card, NavigationRail, Chip, FilterChip and fields: outlined in forms, `variant="filled"` for search and composers.
- Primary as text moves to `primary-text`.

**Vivid becomes marketing-only:** `ThemeProvider` defaults to `defaultExpression='calm'`.

**Brand:** graphite tiles with white glyphs, light tiles with blue glyphs, and the Assist icon (`assist`, in the `os` division).

## Breaking changes

These are visual, not API changes. Every app looks different after updating, with no code change:

1. Surface and primary values change, as above.
2. `ThemeProvider`'s default expression changes from `vivid` to `calm`. To keep the old look on a marketing surface, pass `defaultExpression="vivid"` and import `@nexub/themes/vivid`.
3. Text that used `--color-primary` on a surface is now low-contrast in dark. Use `--color-primary-text`.

## Migration

- **Cards:** put in-flow cards on `surface-container-low` over a `surface` page. A card placed on `surface` no longer stands out in light.
- **Raw colours:** search each app for `#`, `rgb(`, `--color-neutral-*`, `--color-bg-*` and `--color-border-*`. They don't follow the new ramp.
- **Vivid tokens in product UI:**
  - `vivid-gradient` → `color-primary`
  - `vivid-ring` → `Avatar ring="new"`
  - `vivid-glow` → none
  - story rings → `Avatar ring`
- **Check both themes:** screenshot each app's main screens in light and dark. Look for cards that disappeared, hard-coded greys, and hover states lighter than rest.

## Moved out of 13.0

These were planned for 13.0 and move to a later major, so the visual refresh ships on its own:

- removing `tailwind-v3-compat.css` (RFC_12.0.md, answer 1)
- TanStack Table 9
- TypeScript 7
- Babel 8
- Changesets 3

`tailwind-v3-compat.css` stays deprecated.
