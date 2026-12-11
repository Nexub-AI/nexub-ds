'use client'; // docs preview: server pages import every example

import * as React from 'react';
import { Avatar, ListRow } from '@nexub/react';

const chats = [
  { id: 'ada@nexub.com', name: 'Ada Lovelace', time: '09:41', text: 'The dashboard looks great.', unread: 3 },
  { id: 'grace@nexub.com', name: 'Grace Hopper', time: '09:12', text: 'Can you review the PR?', unread: true },
  { id: 'alan@nexub.com', name: 'Alan Turing', time: 'Mon', text: 'Thanks, that worked.', unread: false },
];

export default function Example() {
  const [selected, setSelected] = React.useState('alan@nexub.com');
  return (
    <ul aria-label="Chats" className="flex w-full max-w-sm flex-col gap-0.5">
      {chats.map((c) => (
        <li key={c.id}>
          <ListRow
            leading={<Avatar name={c.name} person={c.id} />}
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
}
