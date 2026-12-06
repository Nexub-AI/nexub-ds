---
'@nexub/core': patch
---

`parseMoney` (behind `MoneyInput` on web and native) now reads Arabic amounts whose currency symbol contains a dot, such as `12.50 ر.س.` (SAR) or `1,234.50 د.إ.` (AED), and de-AT amounts grouped with a dot, such as `€ 1.234,50`, which used to return `null`, and no longer reads de-AT `1.234` as `1.23` (#634).
