# Nexub Design System

The shared UI foundation for all Nexub surfaces — marketing site, product app, and all four products: Leap, Bookub, Payub, Founderub.

## Packages

| Package | Description |
| --- | --- |
| [`@nexub/tokens`](./packages/tokens) | Design tokens — CSS vars, TS types, Tailwind preset |
| [`@nexub/themes`](./packages/themes) | Base resets, light/dark themes, per-product accent overrides |
| [`@nexub/icons`](./packages/icons) | Lucide re-export + custom Nexub icons |
| [`@nexub/react`](./packages/react) | ~85 React components |
| [`@nexub/patterns`](./packages/patterns) | Opinionated brand composites |
| [`@nexub/brand`](./packages/brand) | Official brand files: Nexub mark (colour + mono SVG), app icon tiles, PNG icons, favicon |
| [`@nexub/mcp`](./packages/mcp) | MCP server: components, tokens and design rules for any AI coding tool |

## Build with AI

Claude Code plugin (a skill that builds UI with Nexub components, tokens and Calm Depth rules):

```bash
claude plugin marketplace add Nexub-AI/nexub-ds
claude plugin install nexub-ds@nexub
```

Any MCP client (Cursor, Windsurf, VS Code): `npx -y @nexub/mcp`, see [packages/mcp](./packages/mcp). Other LLMs: [`llms.txt`](https://nexub-ds-docs.pages.dev/llms.txt) and [`llms-full.txt`](https://nexub-ds-docs.pages.dev/llms-full.txt).

All three are generated from the docs registry (`apps/docs/src/registry`) and tokens by `pnpm ai-docs`, so update the registry entry when you change a component's props. CI fails if the output is stale. The plugin installs from the `production` branch and its version follows the package version, so users get updates when a release ships.

## Calm Depth

The product look (13.0, "Calm Depth, warmed"). The components follow these rules; follow them in your own layouts too.

- The page is `--color-ground` (`bg-ground`). In-flow cards are `--color-card` on it (`bg-card`) with the faint card lift, `--elevation-card` (`shadow-card`), and `--color-card-edge` (`border-card-edge`). In light the edge is transparent and the lift is a soft 1px shadow; in dark the edge is white 7% and the lift is a top highlight (`inset 0 1px 0`, white 6%). This replaces 13.0's rule of no shadow on in-flow cards (13.1). `Card` does all of this; `surface="glass"` is only for cards over media.
- Status pills and soft badges are text on a tint: `--color-{success,warning,error,info,neutral}-tint` with `--color-on-…-tint` (`Badge variant="soft"`).
- Form fields keep a 1px outline border at rest (`Input`, `Textarea`, `Select` default to `variant="outlined"`). The filled pill (`variant="filled"`) is only for search boxes and composers (`SearchInput` and `PromptInput` use it).
- Focus stays the system focus ring (`shadow-focus`).
- One filled primary button per view; secondary actions are tonal (`primary-container`).
- Primary as text or an icon on a surface (links, selected labels) is `--color-primary-text`; `--color-primary` is a fill.
- Product UI has no gradient fills on buttons, no glow shadows and no gradient rings. Vivid (`@nexub/themes/vivid`) is for marketing surfaces only, and `ThemeProvider` defaults to Calm.

## Getting started

```bash
node --version   # must be >= 20
pnpm --version   # must be >= 9

pnpm install
pnpm build
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). How changes are proposed and decided (RFCs), what a component's status (alpha, beta, stable, deprecated) promises, and the deprecation policy are in [GOVERNANCE.md](./GOVERNANCE.md).
