import type { ComponentEntry } from '../types';

const entry: ComponentEntry = {
  meta: {
    slug: 'dropdown-menu',
    title: 'Dropdown Menu',
    description: 'A menu of actions opened from a button, built on Radix.',
    category: 'Overlays',
    package: '@nexub/react',
    status: 'stable',
    addedIn: '0.0.1',
    updatedIn: '12.9.0',
    related: ['split-button', 'context-menu', 'popover'],
  },
  props: [
    { name: 'DropdownMenu.Root', type: 'compound', required: false, description: 'Holds the open state (`open`, `onOpenChange`, `defaultOpen`, `modal`).' },
    { name: 'DropdownMenu.Trigger', type: 'compound', required: false, description: 'The button that opens the menu. Use `asChild` with a `Button` or `IconButton`.' },
    { name: 'DropdownMenu.Content', type: 'compound', required: false, description: 'The floating menu (`side`, `align`, `sideOffset` default 4). Since 12.9 it renders in a portal by itself, so a table\'s scroll box or any `overflow` parent no longer clips it.' },
    { name: 'Content portal', type: 'boolean', required: false, default: 'true', description: '12.9: portals by default; was in place before 12.9. `false` renders the menu in place next to the trigger (the old behaviour), for example to keep a scoped theme.' },
    { name: 'Content container', type: 'HTMLElement | null', required: false, default: 'document.body', description: '12.9: the element the portal renders into. Point it inside a `data-theme` or `data-product` wrapper to keep that theme on the menu.' },
    { name: 'DropdownMenu.Portal', type: 'compound', required: false, description: 'Optional since 12.9. Wrapping `Content` in it still works and does not portal twice (its `container` and `forceMount` apply).' },
    { name: 'DropdownMenu.Item', type: 'compound', required: false, description: 'An action (`onSelect`, `disabled`).' },
    { name: 'DropdownMenu.CheckboxItem / RadioGroup / RadioItem', type: 'compound', required: false, description: 'Toggle and single-choice items (`checked`, `onCheckedChange`; `value`, `onValueChange`).' },
    { name: 'RadioItem / CheckboxItem indicator', type: "'start' | 'end'", required: false, default: "'start'", description: '12.2: where the selected mark sits. `end` draws a tick at the inline end and drops the leading slot, so a leading icon sits flush at the start (a Light / Dark / System theme menu).' },
    { name: 'DropdownMenu.Label / Group / Separator', type: 'compound', required: false, description: 'Section heading, grouping and divider.' },
    { name: 'DropdownMenu.Sub / SubTrigger / SubContent', type: 'compound', required: false, description: 'A nested submenu.' },
  ],
  examples: [
    { title: 'Default' },
    { title: 'Checkbox and radio items' },
    { title: 'Theme menu (tick at the end)' },
    {
      title: 'In a scrolling table',
      description: 'Since 12.9 `Content` renders in a portal by default, so a row menu inside a table\'s horizontal scroll box is not clipped. A portalled menu leaves a scoped theme wrapper (`data-theme` or `data-product` on a block inside the page) and takes the page theme, as `Select` does; pass `container` (an element inside the wrapper) or `portal={false}` to keep the scope.',
    },
  ],
  usage: {
    whenToUse: ['Secondary actions behind a "More" button', 'A short set of options that change a view'],
    whenNotToUse: ['Picking a form value: use `Select`', 'Site navigation: use `NavigationMenu` or `TopNav`'],
  },
  a11y: {
    roles: ['menu', 'menuitem', 'menuitemcheckbox', 'menuitemradio'],
    keyboard: [
      { key: 'Enter / Space / Arrow Down', description: 'Opens the menu from the trigger.' },
      { key: 'Arrow Up / Down', description: 'Moves between items.' },
      { key: 'Arrow Right / Left', description: 'Opens or closes a submenu.' },
      { key: 'Escape', description: 'Closes the menu and returns focus to the trigger.' },
    ],
  },
};

export default entry;
