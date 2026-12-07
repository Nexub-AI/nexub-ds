# Dropdown Menu

A menu of actions opened from a button, built on Radix.

- Package: `@nexub/react` · Category: Overlays · Status: stable
- Import: `import { DropdownMenu } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/dropdown-menu

## When to use

- Secondary actions behind a "More" button
- A short set of options that change a view

## When not to use

- Picking a form value: use `Select`
- Site navigation: use `NavigationMenu` or `TopNav`

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `DropdownMenu.Root` | `compound` |  | Holds the open state (`open`, `onOpenChange`, `defaultOpen`, `modal`). |
| `DropdownMenu.Trigger` | `compound` |  | The button that opens the menu. Use `asChild` with a `Button` or `IconButton`. |
| `DropdownMenu.Content` | `compound` |  | The floating menu (`side`, `align`, `sideOffset` default 4). Since 12.9 it renders in a portal by itself, so a table's scroll box or any `overflow` parent no longer clips it. |
| `Content portal` | `boolean` | `true` | 12.9: portals by default; was in place before 12.9. `false` renders the menu in place next to the trigger (the old behaviour), for example to keep a scoped theme. |
| `Content container` | `HTMLElement \| null` | `document.body` | 12.9: the element the portal renders into. Point it inside a `data-theme` or `data-product` wrapper to keep that theme on the menu. |
| `DropdownMenu.Portal` | `compound` |  | Optional since 12.9. Wrapping `Content` in it still works and does not portal twice (its `container` and `forceMount` apply). |
| `DropdownMenu.Item` | `compound` |  | An action (`onSelect`, `disabled`). |
| `DropdownMenu.CheckboxItem / RadioGroup / RadioItem` | `compound` |  | Toggle and single-choice items (`checked`, `onCheckedChange`; `value`, `onValueChange`). |
| `RadioItem / CheckboxItem indicator` | `'start' \| 'end'` | `'start'` | 12.2: where the selected mark sits. `end` draws a tick at the inline end and drops the leading slot, so a leading icon sits flush at the start (a Light / Dark / System theme menu). |
| `DropdownMenu.Label / Group / Separator` | `compound` |  | Section heading, grouping and divider. |
| `DropdownMenu.Sub / SubTrigger / SubContent` | `compound` |  | A nested submenu. |

## Example: Default

```tsx
import { DropdownMenu, IconButton } from '@nexub/react';
import { MoreHorizontal } from '@nexub/icons';

export default function Example() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <IconButton variant="ghost" label="More actions"><MoreHorizontal size="sm" /></IconButton>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="end">
        <DropdownMenu.Label>Project</DropdownMenu.Label>
        <DropdownMenu.Item>Rename</DropdownMenu.Item>
        <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
        <DropdownMenu.Item disabled>Transfer ownership</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item>Archive</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```

More examples (Checkbox and radio items, Theme menu (tick at the end), In a scrolling table): https://nexub-ds-docs.pages.dev/components/dropdown-menu

## Accessibility

- Roles: menu, menuitem, menuitemcheckbox, menuitemradio
- `Enter / Space / Arrow Down`: Opens the menu from the trigger.
- `Arrow Up / Down`: Moves between items.
- `Arrow Right / Left`: Opens or closes a submenu.
- `Escape`: Closes the menu and returns focus to the trigger.

Related: [split-button](split-button.md), [context-menu](context-menu.md), [popover](popover.md)
