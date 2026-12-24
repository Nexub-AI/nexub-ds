# @nexub/mcp

## 13.3.0

### Patch Changes

- @nexub/genui@13.3.0

## 13.2.0

### Patch Changes

- @nexub/genui@13.2.0

## 13.1.0

### Patch Changes

- @nexub/genui@13.1.0

## 13.0.0

### Patch Changes

- @nexub/genui@13.0.0

## 12.10.2

### Patch Changes

- @nexub/genui@12.10.2

## 12.10.1

### Patch Changes

- f954203: The Claude plugin and the skill folder `@nexub/mcp` ships now hold one example per component page, with a link to the rest on the docs site, so the plugin fits the Claude plugin directory's 500 KiB text limit (12.10.0 was refused at 626 KiB). `llms-full.txt` keeps every example. `pnpm ai-docs` fails when the plugin's text goes over 500,000 bytes.
  - @nexub/genui@12.10.1

## 12.10.0

### Patch Changes

- @nexub/genui@12.10.0

## 12.9.0

### Patch Changes

- @nexub/genui@12.9.0

## 12.8.0

### Minor Changes

- ed2153b: 12.8 Generative UI alpha (RFC #823, accepted with changes on 2026-11-28).

  - **`@nexub/genui`** (new, `alpha`): render the UI an agent returns as JSON with Nexub components, without trusting it. `<GenUI document={…} actions={['choosePlan']} onAction={…} />` validates every document before it renders: only catalog components and props, every string as text (no HTML, no Markdown, no `className`, `style`, `on*`, `ref`, `id` or `as`), and buttons that send a named action the host accepts. The v1 catalog is display-only: `Card`, `DescriptionList`, `Table`, `Badge`, `Alert`, `StreamingText` and `Button`; forms and fields come in v1.1. It takes JSON text while `streaming` (skeletons for nodes still arriving, buttons disabled, one "Answer ready" announcement), `onInvalid="drop" | "reject"`, `onIssues`, a narrowed `catalog`, lower `limits` (depth 16, 500 nodes, 256 kB by default) and `headingLevel`. `@nexub/react` is a peer dependency.
  - **`@nexub/genui/schema`** (no React, no DOM, for servers): the versioned JSON Schema (2020-12, also published as `@nexub/genui/schema/v1.json`), `catalog` with `only()` and `without()`, a pure `validate()` that returns the cleaned document and issues with JSON Pointer paths, a streaming-tolerant `parsePartial()`, and `toolSchema()` for an LLM's structured-output or tool-input parameter.
  - **`@nexub/mcp`**: three tools for agents that answer with UI: `get_genui_schema` (the schema and its rules, optionally narrowed to some components), `get_genui_component` (one catalog entry with an example) and `validate_genui` (the issues `<GenUI>` would find).
  - **`@nexub/core`**: optional `genuiRegion`, `genuiReady` and `genuiFallback` messages, to translate GenUI with the rest of the app.
  - **Native parity:** gap. The schema is platform-neutral, but only the web renderer ships in 12.8; native apps show the message's text answer.

### Patch Changes

- Updated dependencies [ed2153b]
  - @nexub/genui@12.8.0

## 12.7.0

## 12.6.0

## 12.5.0

## 12.4.0

## 12.3.0

## 12.2.0

## 12.1.0

## 12.0.0

## 11.9.0

## 11.8.0

## 11.7.0

## 11.6.0

## 11.5.0

## 11.4.0

## 11.3.0

## 11.2.0

## 11.1.0

## 11.0.0

## 10.9.0

## 10.8.0

## 10.7.0

## 10.6.0

## 10.5.1

## 10.5.0

## 10.4.0

## 10.3.0

## 10.2.0

## 10.1.0

## 10.0.0

## 9.9.1

## 9.9.0

## 9.8.0

## 9.7.0

## 9.6.0

## 9.5.0

## 9.4.0

## 9.3.0

## 9.2.0

## 9.1.0

## 9.0.0

## 8.9.0

## 8.8.0

## 8.7.0

## 8.6.0

## 8.5.0

## 8.4.0

## 8.3.0

## 8.2.0

## 8.1.0

## 8.0.0

## 7.9.0

## 7.8.0

## 7.7.0

## 7.6.0

## 7.5.0

## 7.4.0

## 7.3.0

## 7.2.0

## 7.1.0

## 7.0.1

## 7.0.0

## 6.9.0

## 6.8.0

## 6.7.0

## 6.6.0

## 6.5.0

## 6.4.0

## 6.3.0

## 6.2.0

## 6.1.0

## 6.0.0

## 5.9.0

## 5.8.0

## 5.7.0

## 5.6.0

## 5.5.0

## 5.4.0

## 5.3.0

## 5.2.0

## 5.1.0

## 5.0.1

## 5.0.0

## 4.9.0

## 4.8.0

## 4.7.0

## 4.6.0

## 4.5.0

## 4.4.0

## 4.3.0

## 4.2.0

## 4.1.0

## 4.0.0

## 3.9.0

## 3.8.0

## 3.7.0

## 3.6.0

## 3.5.0

## 3.4.0

### Minor Changes

- a227275: Docs for AI.

  - **MCP prompts.** `@nexub/mcp` now offers two prompts next to its tools: `build_screen` (build a page or a React Native screen from a short description) and `review_screen` (check UI code against the Nexub checklist and fix it). Each carries the guidelines, so the model has the rules without a separate tool call. In Claude Code they appear as `/mcp__nexub-ds__build_screen` and `/mcp__nexub-ds__review_screen`.
  - **A Markdown version of every docs page.** Each component and pattern page is also served as Markdown at the same URL plus `.md` (for example `/components/button.md`), and `llms.txt` links to those versions, following llmstxt.org. Pages get **Copy as Markdown** and **View as Markdown** buttons for pasting into any AI chat.
  - **New docs page: AI tools and MCP.** How to connect the MCP server to Claude Code, Cursor, Windsurf or VS Code, the Claude Code plugin, `llms.txt` and `llms-full.txt`, and prompts that work.
  - Pattern pages for the marketing sections now show the right import (`@nexub/marketing`, not `@nexub/patterns`).

## 3.3.0

## 3.2.0

## 3.1.0

## 3.0.0

## 2.9.0

## 2.8.0

## 2.7.0

## 2.6.0

## 2.5.0

## 2.4.0

### Patch Changes

- da054ef: Governance and component status. New `GOVERNANCE.md`: RFCs (when they are required and a template), who decides, the `alpha → beta → stable → deprecated` lifecycle with promotion criteria, and the deprecation policy (deprecate in a minor, remove only in the next major). The `@deprecated` JSDoc on `Banner`, `Callout`, `Tag` and `StatusPill` now says their removal is planned in 3.0 (it said 1.0); no behaviour change. The docs show a status badge on every component page, including Alpha on the React Native pages, and a "Deprecated — removal planned in 3.0" notice with the replacement on deprecated ones; the AI references in `@nexub/mcp` carry the same removal note.

## 2.3.1

### Patch Changes

- c67c72a: Published with npm trusted publishing (OIDC) from the `Nexub-AI/nexub-ds` release workflow, so every version now carries npm provenance: you can check on npmjs.com that it was built from this repository's source. No code changes.

## 2.3.0

## 2.2.0

## 2.1.0

### Minor Changes

- 1983f67: **React Native: docs, AI tooling and app icons** (MOBILE_PLAN.md, phase M5):

  - `@nexub/react-native` README is the reference: install, provider, every component and screen pattern, and the rules they follow.
  - Claude skill and `llms.txt` / `llms-full.txt` include the React Native reference. `@nexub/mcp` adds a `get_react_native` tool.
  - Docs: a Getting started → React Native page, with a web-to-native component map.
  - `@nexub/brand`: mobile app icons for the hub and every product. `assets/mobile/<product>-ios.png` is a 1024 px full-bleed square; the Android adaptive icon ships as `-android-foreground/background/monochrome.png` layers, including a monochrome layer for Android 13+ themed icons.

## 2.0.0

## 1.9.0

## 1.8.0

## 1.7.0

### Minor Changes

- b341d66: New `@nexub/mcp` package: an MCP server (`npx -y @nexub/mcp`) that gives Claude, Cursor and any MCP client the components, patterns, tokens and design rules of the installed release. Ships alongside the `nexub-ds` Claude Code plugin and `llms.txt` on the docs site, all generated from the docs registry.
