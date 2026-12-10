'use client'; // docs preview: server pages import every example

import { CountBadge } from '@nexub/react';

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <CountBadge count={1} />
      <CountBadge count={12} />
      <CountBadge count={140} />
    </div>
  );
}
