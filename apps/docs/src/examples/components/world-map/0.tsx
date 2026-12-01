'use client'; // docs preview: server pages import every example

import { WorldMap } from '@nexub/react';

const tenants = [
  { country: 'US', value: 128 },
  { country: 'GB', value: 64 },
  { country: 'SG', value: 42 },
  { country: 'IN', value: 37 },
  { country: 'DE', value: 21 },
  { country: 'BR', value: 12 },
  { country: 'AU', value: 9 },
  { country: 'AE', value: 4 },
];

export default function Example() {
  return (
    <WorldMap
      className="w-full max-w-3xl"
      ariaLabel="Tenants by country"
      points={tenants.map((t) => ({ ...t, label: `${t.value} tenants` }))}
    />
  );
}
