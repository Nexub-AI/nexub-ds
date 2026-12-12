'use client'; // docs preview: server pages import every example

import { Sparkline } from '@nexub/react';

export default function Example() {
  return (
    <div className="flex items-center gap-6">
      <Sparkline values={[4, 6, 5, 8, 9, 12]} tone="good" label="Revenue, rising" />
      <Sparkline values={[9, 8, 8, 6, 7, 5]} tone="danger" label="Conversion, falling" />
      <Sparkline values={[5, 6, 5, 6, 5, 6]} tone="neutral" label="Refunds, flat" />
    </div>
  );
}
