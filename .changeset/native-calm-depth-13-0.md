---
'@nexub/react-native': major
---

13.0 "Calm Depth, warmed" for React Native.

- **`personHue(id)`**: the person hue (1–8) for a stable id, FNV-1a over the id's UTF-8 bytes, the same hash as web, so a person keeps their colour across platforms. `theme.people` holds the eight hues and `personColors(theme.people, id)` picks one.
- **Theme**: two new roles, `selected` (a selected list row) and `primary-text` (primary as text or an icon on a surface), plus `theme.status` (`online`, `like`, `bubbleOut`, `ringNew`, `edge`) and an elevation level `0.5` (a faint shadow in light, none in dark). With an older `@nexub/tokens` they fall back to secondary-container, primary, the category colours and the 13.0 values, so nothing reads `undefined`.
- **Avatar**: `person` gives the initials the person's hue; `ring` (`new` / `seen`) draws a 2.5pt ring with a 2.5pt gap outside the avatar; the status dot is no longer clipped, the online dot uses `status.online` with a 2.5pt ring of `ringColor` (default surface-container-low). **Breaking:** sizes are now 22 / 32 / 40 / 48 / 58pt (`xs` was 24, `xl` was 64); the names are unchanged. `AVATAR_SIZE` exports the table.
- **MessageBubble** and **MessageGroup** (new): person-to-person chat bubbles. Incoming on surface-container-low (light) / surface-container (dark), outgoing on `status.bubbleOut` with on-primary text; radius 24 with a 4pt tail corner, at most 72% wide. A group shares one time and one tail. Text, image, file card and voice note (primary-container play button, played waveform on-primary-container), and reactions in an elevated pill on the bottom edge (hearts in `status.like`). `ChatScreen` takes the same bubble colours and shape.
- **ListRow** (new): a conversation or inbox row with no dividers: 12pt padding, radius xl, pressed surface-container-high, selected on the `selected` role; leading avatar, title, meta, second line and badge; `unread` darkens the meta and second line and shows a CountBadge or an 8pt primary dot.
- **CountBadge** (new): a 20pt primary pill, 11pt bold, capped at 99+, with an accessible label.
- **Card**: the default flat card rests on surface-container-low with elevation 0.5 in light and a 1px `status.edge` border in dark.
- **NavigationRail**: the active pill is neutral, surface-container-low with elevation 0.5 in light and surface-container-highest in dark, with an on-surface icon. **Breaking** if you matched on the secondary-container pill.
- **Chip / FilterChip**: selected is primary-container / on-primary-container with no border (was secondary-container).
- **TextField**: outlined fields sit on surface-container-low (read-only on surface-container); new `variant="filled"`, a borderless pill on surface-container for composers. SearchField is the filled pill.
- **Primary as text**: Button `text`, Link, selected IconButton, the ListItem button and check, Tabs, the step labels, the calendar's today, LoadingIndicator, RefreshControl, the ActionSheet tint and the navigation tints use `primary-text` instead of `primary`.
