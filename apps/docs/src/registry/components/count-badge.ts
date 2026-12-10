import type { ComponentEntry } from '../types';

const entry: ComponentEntry = {
  meta: {
    slug: 'count-badge',
    title: 'Count Badge',
    description: 'An unread count: a 20px primary pill that caps at 99+ and reads the real number.',
    category: 'Labels & Badges',
    package: '@nexub/react',
    webOnly: 'Not ported yet (a 13.0 parity gap). On phones, use Badge with the count.',
    status: 'alpha',
    addedIn: '13.0.0',
    related: ['list-row', 'badge', 'navigation-rail'],
  },
  usage: {
    whenToUse: ['Unread counts on list rows, tabs and navigation items.'],
    whenNotToUse: ['Status or category labels: use Badge or Chip.', 'Counts that are content, such as a total: show the number as text.'],
  },
  props: [
    { name: 'count', type: 'number', required: true, description: 'The count. Nothing renders at 0 unless `showZero`.' },
    { name: 'max', type: 'number', default: '99', description: 'Above this the badge shows "99+".' },
    { name: 'showZero', type: 'boolean', default: 'false', description: 'Render at 0 too.' },
    { name: 'label', type: 'string', description: 'Read instead of the number, e.g. "3 unread messages". Default: the localised "3 unread" (`messages.unreadNotifications`).' },
  ],
  examples: [{ title: 'Default' }, { title: 'Counts', description: 'One and two digits, and the 99+ cap.' }],
  a11y: {
    roles: ['none: the number is hidden and a visually hidden label is read'],
    screenReader: ['Reads "140 unread" even when the badge shows 99+.'],
  },
};

export default entry;
