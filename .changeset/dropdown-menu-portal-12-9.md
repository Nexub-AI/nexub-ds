---
'@nexub/react': minor
---

`DropdownMenu.Content` now renders in a portal by default; pass `portal={false}` for the old in-place rendering. A menu opened inside a table's scroll box (`overflow-x-auto`) or any other `overflow` parent is no longer clipped or drawn over the rows. This is a fix shipped in a minor: the owner approved the default change for 12.9 (an exception to the "defaults change only in a major" rule, for this change only).

- New props on `DropdownMenu.Content`: `portal?: boolean` (default `true`) and `container?: HTMLElement | null` (the element the portal renders into, default `document.body`).
- `DropdownMenu.Portal` is still exported. Wrapping `Content` in it keeps working and does not portal twice; the wrapper is now optional.
- Submenus (`SubContent`) render inside the portalled menu as before. The `sheet` bottom sheet below `md` is unchanged.
- Theming: like `Select`, a portalled menu leaves a theme scope set on a block inside the page (`data-theme` or `data-product` on a wrapper, not on `<html>`) and takes the page's theme. To keep a scoped theme, pass `container` (an element inside the scoped wrapper) or `portal={false}`.
- Tests that looked for the open menu inside the render container should query `document` / `screen` instead.
