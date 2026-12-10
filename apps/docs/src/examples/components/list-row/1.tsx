'use client'; // docs preview: server pages import every example

import { ListRow } from '@nexub/react';

export default function Example() {
  return (
    <nav aria-label="Folders" className="flex w-full max-w-sm flex-col gap-0.5">
      <ListRow href="#inbox" title="Inbox" secondary="12 new" unread={12} selected />
      <ListRow href="#archive" title="Archive" secondary="Nothing new" />
    </nav>
  );
}
