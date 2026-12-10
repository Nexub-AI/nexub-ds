---
'@nexub/brand': major
'@nexub/core': minor
'@nexub/tokens': minor
'@nexub/themes': minor
---

**13.0 Calm Depth: new app icon tiles, and the Assist app.**

- **Dark tiles** are graphite (a vertical #3c3d40 → #1d1e20 gradient, matching the new dark surface ramp) instead of near-black, with a white line glyph instead of violet. The violet halo is gone; the soft sheen and thin light edge stay.
- **Light tiles** draw the glyph in the new blue primary (#0b66d6) on white instead of violet.
- **Hub tile** (`app-icon.svg`, `app-icon-light.svg`, `favicon.ico`, `mobile/nexub-*`) shows the Nexub mark in its own brand colours on both tiles.
- iOS and Android icons and the favicon are regenerated from the same sources; Android monochrome icons are unchanged.
- **New: Assist** (`assist`), Nexub's support-ticket app: `app-icon-assist.svg`, `-light.svg`, `-192.png`, `-512.png` and `mobile/assist-*`. `assist` is also a new app key in the `os` division (`data-product="assist"`, `PRODUCT_KEYS`, `@nexub/themes/products`, native `color.spot.assist`).

**Migrating:** nothing to change in code. If an app copies the brand files at build time, it gets the new tiles on update; check any screenshot or store listing that shows the old violet icons.
