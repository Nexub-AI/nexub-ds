---
'@nexub/react': patch
---

Smaller `Drawer`, `Popover`, `Dialog`, `AlertDialog`, `CommandPalette`, `Heading`, `HelperText`, `Label`, `EyebrowChip`, `Countdown` and `Kbd` entries, same behaviour: the bundled vaul (Drawer, Sheet) is minified with terser, the modal and the floating surface styles load separately, and the text components no longer load the field styles.
