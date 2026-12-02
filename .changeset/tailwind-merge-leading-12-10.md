---
'@nexub/react': patch
---

Text keeps the line height of its size again when the app has tailwind-merge 3.7.1 or later installed. 3.7.1 stopped letting a text size class (`text-sm`, `text-body-md`) replace an earlier `leading-*` class, so some components (fields, checkboxes, choice lists, page templates) rendered tighter text. `cn()` now keeps that rule for every 3.x version, and `@nexub/react` requires `tailwind-merge` ^3.7.1.
