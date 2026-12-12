'use client'; // docs preview: server pages import every example

import { SegmentedControl } from '@nexub/react';

export default function Example() {
  return (
    <SegmentedControl.Root defaultValue="open" aria-label="Orders">
      <SegmentedControl.Item value="open" count={24}>Open</SegmentedControl.Item>
      <SegmentedControl.Item value="review" count={3} tone="attention">Review</SegmentedControl.Item>
      <SegmentedControl.Item value="closed" count={318}>Closed</SegmentedControl.Item>
    </SegmentedControl.Root>
  );
}
