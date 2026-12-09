---
'@nexub/react': patch
---

`ThemeProvider` no longer removes the `data-theme` that `ThemeScript` set while the page hydrates. Its first pass applied the default theme (`system`, which removes the attribute) before the stored choice. When the re-render that restored it suspended on a lazy chunk, a saved theme that differs from the system setting flipped until the chunk arrived.
