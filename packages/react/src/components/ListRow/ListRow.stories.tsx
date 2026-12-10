import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { ListRow } from './ListRow.js';
import { Avatar } from '../Avatar/Avatar.js';

const meta: Meta<typeof ListRow> = {
  title: 'Components/ListRow',
  component: ListRow,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof ListRow>;

const chats = [
  { id: 'ada@nexub.com', name: 'Ada Lovelace', time: '09:41', text: 'The dashboard looks great.', unread: 3 as number | boolean, status: 'online' as const },
  { id: 'grace@nexub.com', name: 'Grace Hopper', time: '09:12', text: 'Can you review the PR?', unread: true },
  { id: 'alan@nexub.com', name: 'Alan Turing', time: 'Mon', text: 'Thanks, that worked.', unread: false },
  { id: 'katherine@nexub.com', name: 'Katherine Johnson', time: 'Sun', text: 'Numbers are in the sheet.', unread: 128 },
];

/** A chat list in a pane (surface-container-low): hover, selected, unread count and dot. */
export const ChatList: Story = {
  render: () => {
    const [selected, setSelected] = React.useState('alan@nexub.com');
    return (
      <ul aria-label="Chats" className="flex max-w-sm flex-col gap-0.5 bg-[var(--color-surface-container-low)] p-2">
        {chats.map((c) => (
          <li key={c.id}>
            <ListRow
              leading={<Avatar name={c.name} person={c.id} status={'status' in c ? c.status : undefined} />}
              title={c.name}
              meta={c.time}
              secondary={c.text}
              unread={c.unread}
              selected={selected === c.id}
              onClick={() => setSelected(c.id)}
            />
          </li>
        ))}
      </ul>
    );
  },
};

/** Rows as links (`href`), the current one marked with `aria-current="page"`. */
export const Links: Story = {
  render: () => (
    <nav aria-label="Folders" className="flex max-w-sm flex-col gap-0.5">
      <ListRow href="#inbox" title="Inbox" meta="12" selected />
      <ListRow href="#archive" title="Archive" />
    </nav>
  ),
};
