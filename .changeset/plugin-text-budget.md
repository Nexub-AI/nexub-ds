---
'@nexub/mcp': patch
---

The Claude plugin and the skill folder `@nexub/mcp` ships now hold one example per component page, with a link to the rest on the docs site, so the plugin fits the Claude plugin directory's 500 KiB text limit (12.10.0 was refused at 626 KiB). `llms-full.txt` keeps every example. `pnpm ai-docs` fails when the plugin's text goes over 500,000 bytes.
