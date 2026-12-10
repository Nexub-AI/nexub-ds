import type { ComponentEntry } from '../types';

const entry: ComponentEntry = {
  meta: {
    slug: 'list-row',
    title: 'List Row',
    description: 'A conversation or inbox row: avatar, title, time, a secondary line and an unread badge, with no dividers.',
    category: 'Data Display',
    package: '@nexub/react',
    webOnly: 'Not ported yet (a 13.0 parity gap). On phones, build the row from Avatar, Text and CountBadge in a pressable.',
    status: 'alpha',
    addedIn: '13.0.0',
    related: ['avatar', 'count-badge', 'notification-item', 'message-bubble'],
  },
  usage: {
    whenToUse: [
      'Chat lists, inboxes and people pickers: one row per conversation or person, the current one selected.',
      'Rows that need an unread state: the time and preview turn stronger and a count or a dot appears.',
    ],
    whenNotToUse: [
      'Tabular data with columns: use Table or DataTable.',
      'Settings and menus: use the menu components or a plain list of links.',
    ],
  },
  props: [
    { name: 'leading', type: 'ReactNode', description: 'Leading slot, usually an `Avatar` (with `person` for a stable hue).' },
    { name: 'title', type: 'ReactNode', required: true, description: 'The first line, truncated.' },
    { name: 'meta', type: 'ReactNode', description: 'Trailing text on the first line, usually the time.' },
    { name: 'secondary', type: 'ReactNode', description: 'The second line, e.g. the last message, truncated to one line.' },
    { name: 'unread', type: 'boolean | number', description: 'A number shows a `CountBadge` (99+ cap), `true` an 8px primary dot read as "Unread". The time turns on-primary-container and the second line on-surface.' },
    { name: 'badge', type: 'ReactNode', description: 'A trailing badge on the second line; replaces the unread badge.' },
    { name: 'selected', type: 'boolean', default: 'false', description: '`--color-selected` behind the row, with `aria-current` (`"page"` for links) or `aria-selected` (options).' },
    { name: 'href', type: 'string', description: 'Renders a link. Unsafe URLs (javascript: …) are dropped. `role="option"` instead renders an option for a listbox you manage (`aria-selected`); with neither, the row is a button.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'A disabled button (or `aria-disabled` link and option).' },
  ],
  examples: [
    { title: 'Chat list', description: 'Hover is surface-container-high, the selected row `--color-selected`; unread rows show a count or a dot.' },
    { title: 'Links', description: '`href` makes each row a link; the selected one is `aria-current="page"`.' },
  ],
  a11y: {
    roles: ['button (default), link (`href`) or option (`role="option"`)'],
    keyboard: [
      { key: 'Tab', description: 'Moves to the row (buttons and links). Options are moved by the listbox you build around them.' },
      { key: 'Enter / Space', description: 'Activates the row.' },
    ],
    screenReader: [
      'The row reads its title, time, second line and the unread state ("3 unread" or "Unread") as one name.',
      'Selected rows are `aria-current` (buttons and links) or `aria-selected` (options).',
    ],
    notes: ['Focus is the system focus ring, which follows the 16px corners.'],
  },
};

export default entry;
