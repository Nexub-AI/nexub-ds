---
'@nexub/react': major
'@nexub/themes': major
'@nexub/patterns': major
---

**13.0 Calm Depth components.** The web components move to the Calm Depth look (RFC_13.0.md). APIs stay backward compatible; the visual changes and one default below are breaking.

**New**

- `personHue(id)`: a stable person hue (1–8) for an id, the same on web and native. FNV-1a 32-bit over the UTF-8 bytes of the id, then `(h % 8) + 1`. `personHue('alice@nexub.com') === 5`.
- `ListRow` (alpha): a conversation or inbox row with leading (Avatar), title, time, a secondary line and a trailing badge. 12px padding, 16px corners, no dividers; hover surface-container-high, selected `--color-selected`. `unread` (a number shows a `CountBadge`, `true` an 8px primary dot) turns the time on-primary-container and the second line on-surface. A button, a link (`href`) or an option (`role="option"`).
- `CountBadge` (alpha): a 20px primary pill with on-primary text, 11px bold, 99+ cap, and an accessible "3 unread" label.
- `MessageFile` (alpha: icon tile, name, size, download) and `MessageVoice` (alpha: play button, waveform, duration) for `MessageBubble variant="file"` and `variant="voice"`.

**Changed**

- **Avatar:** `person` gives the initials that person's hue (`--color-person-N-container`, N = `personHue(person)`). `ring="new" | "seen"` draws a story ring (2.5px with a 2.5px gap of `ringColor`). The status dot is no longer clipped: the avatar box no longer hides overflow and the image clips itself. The online dot is `--color-online` with a 2.5px ring of `ringColor` (default `var(--color-surface-container-low)`). Sizes are 22 / 32 / 40 / 48 / 58px (`xs` was 24, `xl` was 64).
- **MessageBubble:** outgoing bubbles are `--color-bubble-out` with on-primary text (they were primary-container); incoming (`from="other"`) are surface-container-low in light and surface-container in dark (they were surface-container-high). 24px corners with a 4px tail corner, 72% wide at most (was 85%). New props: `variant` (`text`, `image`, `file`, `voice`), `grouped` (`first`, `middle`, `last`: a run shares one `time` under the last bubble), `time` and `reactions` (a pill over the bottom edge; hearts in `--color-like`). New `messages` string: `reactions` (MessageFile has `download`; MessageVoice `voiceMessage`, `play` and `pause`).
- **Card:** in-flow cards are surface-container-low (was surface-elevated) with no border in light; dark gets a 1px `--color-edge` border and a top highlight. Light `flat` cards carry `--elevation-0-5`. `surface="glass"` stays for cards over media.
- **NavigationRail:** the active pill is surface-container-low with `--elevation-0-5` in light and surface-container-highest in dark (was secondary-container), with on-surface icon; labels are label-sm.
- **FilterChip:** selected is primary-container with on-primary-container and no border (was secondary-container).
- **Fields:** `Input`, `Textarea` and `Select` are outlined on surface-container-low (was surface-container-lowest). New `variant="filled"` (surface-container, no border at rest, pill corners; 24px on Textarea) for search boxes and composers only. `SearchInput` defaults to `filled`; `PromptInput` is a filled composer (no border at rest).
- **Primary as text:** links (`Link`, `Button variant="link"`, the base `a` style), active tabs, the MessageBubble Retry, feedback thumbs, MessageCard toggle, Stepper's current step, RadioCard's checked icon, AgentAvatar's glyph, DataTable's active filter, EventCalendar's current day, FileUpload, ChartTable, KycPage and the floating label use `--color-primary-text`. Fills, borders and focus stay `--color-primary`.

**Breaking: `ThemeProvider` defaults to Calm.** `defaultExpression` now defaults to `'calm'` (it was `'vivid'` from 5.0). Vivid (`@nexub/themes/vivid`) is for marketing surfaces only.

**Migrating**

- Marketing sites that want Vivid: pass `defaultExpression="vivid"` to `ThemeProvider` (or set `data-expression="vivid"` on `<html>` in server HTML) and import `@nexub/themes/vivid`.
- Vivid tokens in product UI: `vivid-gradient` → `--color-primary`; `vivid-ring` → `Avatar ring="new"`; `vivid-glow` → none (remove it); hand-made story rings → `Avatar ring`.
- Text or icons that used `var(--color-primary)` on a surface → `var(--color-primary-text)`.
- Avatars in fixed-size slots: `xs` is now 22px and `xl` 58px. The story ring draws 5px outside the box; leave room for it.
- Search and composer fields you built from `Input`: pass `variant="filled"`. Form fields keep the outlined default.
- Snapshot tests of MessageBubble, Card, NavigationRail, FilterChip and fields will change.
