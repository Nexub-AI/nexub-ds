# Sidebar

Vertical app navigation: a header, grouped items with icons, and a pinned footer. Collapses to icons.

- Package: `@nexub/react` · Category: Navigation · Status: stable
- Import: `import { Sidebar } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/sidebar

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `collapsed` | `boolean` |  | Icon-only width. Labels stay for screen readers and show as a native tooltip. |
| `aria-label` | `string` |  | Name of the nav landmark. Defaults to the localised "Sidebar". |
| `SidebarHeader status` | `ReactNode` |  | Trailing element next to the logo (`Sidebar.Header` children), e.g. a `Badge`. Moves under the logo when they don’t fit. |
| `SidebarGroup label` | `string` |  | Heading above a group of items. |
| `SidebarGroup collapsible` | `boolean` | `false` | 12.2: the label becomes a button (`aria-expanded`, `aria-controls`) with a chevron that folds the items away. Stays open, toggle hidden, in the icon rail. |
| `SidebarGroup defaultOpen / open / onOpenChange` | `boolean / boolean / (open: boolean) => void` | `true` | 12.2: uncontrolled start state, or controlled open state, of a `collapsible` group. |
| `SidebarItem icon` | `ReactNode` |  | Leading icon; the only thing shown when collapsed. |
| `SidebarItem active` | `boolean` |  | Marks the current page (`aria-current="page"`). 13.1: a top item shows as a card on the ground (card colour, `--elevation-card`, semibold). |
| `SidebarItem level` | `'top' \| 'sub'` | `'top'` | 13.1: `sub` is a second-level item under a top item: indented, smaller, active as a `primary-container` tint. Hidden in the icon rail. |
| `SidebarItem asChild` | `boolean` |  | Use your router `<Link>` as the item; pass it as the only child. |
| `Sidebar.Separator / Footer` | `compound` |  | A divider, and a footer that stays pinned while the items scroll. |

## Example: Default

```tsx
import { Badge, Logo, Sidebar } from '@nexub/react';
import { BarChart3, Folder, Home, Settings, Users } from '@nexub/icons';

export default function Example() {
  return (
    <div className="h-95">
      <Sidebar.Root aria-label="Workspace" className="rounded-shape-container">
        <Sidebar.Header status={<Badge variant="soft" size="sm">Beta</Badge>}>
          <Logo size="sm" />
        </Sidebar.Header>
        <Sidebar.Group>
          <Sidebar.Item href="#" icon={<Home size="sm" />} active>Overview</Sidebar.Item>
          <Sidebar.Item href="#" icon={<Folder size="sm" />}>Projects</Sidebar.Item>
          <Sidebar.Item href="#" icon={<BarChart3 size="sm" />}>Reports</Sidebar.Item>
        </Sidebar.Group>
        <Sidebar.Group label="Admin">
          <Sidebar.Item href="#" icon={<Users size="sm" />}>Members</Sidebar.Item>
          <Sidebar.Item href="#" icon={<Settings size="sm" />}>Settings</Sidebar.Item>
        </Sidebar.Group>
        <Sidebar.Footer className="text-body-sm text-on-surface-muted">v2.4.0</Sidebar.Footer>
      </Sidebar.Root>
    </div>
  );
}
```

More examples (Collapsed, Collapsible groups, Sub items): https://nexub-ds-docs.pages.dev/components/sidebar

Related: [app-shell](app-shell.md), [navigation-rail](navigation-rail.md), [top-nav](top-nav.md)
