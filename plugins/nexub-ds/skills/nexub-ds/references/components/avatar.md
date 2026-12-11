# Avatar

Displays a user's profile picture with initials fallback.

- Package: `@nexub/react` · Category: Avatar · Status: stable
- Import: `import { Avatar } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/avatar

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` |  | URL of the profile image. |
| `name` | `string` |  | Full name used to generate initials when no image is provided. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Controls avatar dimensions. |
| `badge` | `boolean` |  | Shows a status badge on the avatar. |
| `badgeColor` | `string` |  | Colour of the status badge. |
| `fallback` | `ReactNode` |  | Custom fallback rendered when the image fails to load and no name is provided. |
| `person` | `string` |  | 13.0: a stable person id (user id or email). The initials get that person's hue, `--color-person-N-container`, N = `personHue(person)` (FNV-1a of the UTF-8 bytes, the same on web and native). Wins over `category`. |
| `ring` | `'new' \| 'seen' \| 'none'` | `'none'` | 13.0: a story ring, 2.5px with a 2.5px gap of `ringColor`, drawn outside the box. `new` is `--color-ring-new`, `seen` `--color-outline-variant`. |
| `ringColor` | `string` | `'var(--color-surface-container-low)'` | 13.0: the surface behind the avatar: the status dot's 2.5px ring and the story ring's gap. |
| `AgentAvatar icon` | `ReactNode` |  | AgentAvatar (12.2, beta): the app glyph inside the tile, e.g. an `@nexub/icons` icon. Default: a bot. |
| `AgentAvatar src` | `string` |  | AgentAvatar: an image for the tile instead of `icon` (e.g. an `@nexub/brand` app tile). Falls back to `icon` if it fails. |
| `AgentAvatar name` | `string` |  | AgentAvatar: who the agent is ("Payhub agent"). Read as "Payhub agent, AI agent" (`messages.aiAgent`). |
| `AgentAvatar size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | AgentAvatar: the same size scale as Avatar. |
| `AgentAvatar category` | `CategoryColor` |  | AgentAvatar: a category colour for the tile. Default: the brand tile look, a primary glyph on a surface tile. |

## Example: Default

```tsx
import { Avatar } from '@nexub/react';

export default function Example() {
  return <Avatar name="Alex Johnson" />;
}
```

More examples (Sizes, With image, With badge, People and story rings, Agent avatar): https://nexub-ds-docs.pages.dev/components/avatar

## Accessibility

- Roles: img (when named)
- Avatar reads its `name`, plus the `status` ("Ada Lovelace, Away"). Without a name it is decorative and hidden.
- AgentAvatar is always `role="img"` and its name says it is an AI agent ("Payhub agent, AI agent", from `messages.aiAgent`). The glyph and the sparkle are hidden.
