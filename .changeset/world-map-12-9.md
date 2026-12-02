---
'@nexub/react': minor
'@nexub/core': minor
---

12.9 WorldMap.

- **`@nexub/react`**: new `WorldMap` (`alpha`), a dotted world map with one dot per country, sized by value: `<WorldMap points={[{ country: 'SG', value: 42, label: '42 tenants' }]} onSelect={(code) => …} />`. `country` is an ISO 3166-1 alpha-2 code; dots grow on a square-root scale, and hover or focus shows the flag, the country name (from `Intl.DisplayNames` in the provider locale) and the label or `formatValue(value)`. Every point is in the tab order with a name, Enter and Space call `onSelect`, and a visually hidden table lists every country. Unknown codes are skipped with a warning in development. No geo library: the land is a precomputed grid from Natural Earth (public domain), about 2 kB gzipped. Strict-CSP safe, light and dark, any `data-product`.
- **`@nexub/core`**: `worldMap` ("World map") and `worldMapCountry` ("Country") messages, to translate WorldMap's name and table heading.
- **Native parity:** gap. `@nexub/react-native` has no WorldMap yet; on phones, list the countries and counts.
