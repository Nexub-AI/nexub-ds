'use client'; // docs preview: server pages import every example

import * as React from 'react';
import { WorldMap } from '@nexub/react';

const tenants = [
  { id: 1, name: 'Acme Logistics', country: 'SG' },
  { id: 2, name: 'Northwind', country: 'GB' },
  { id: 3, name: 'Globex', country: 'US' },
  { id: 4, name: 'Initech', country: 'US' },
  { id: 5, name: 'Umbrella Health', country: 'DE' },
];

const counts = Object.entries(
  tenants.reduce<Record<string, number>>((acc, t) => ({ ...acc, [t.country]: (acc[t.country] ?? 0) + 1 }), {}),
).map(([country, value]) => ({ country, value, label: `${value} ${value === 1 ? 'tenant' : 'tenants'}` }));

export default function Example() {
  const [country, setCountry] = React.useState<string | null>(null);
  const shown = country ? tenants.filter((t) => t.country === country) : tenants;
  return (
    <div className="flex w-full max-w-3xl flex-col gap-4">
      <WorldMap ariaLabel="Tenants by country" points={counts} onSelect={setCountry} />
      <ul className="m-0 flex flex-col gap-1 ps-4 text-body-md text-on-surface" aria-live="polite">
        {shown.map((t) => (
          <li key={t.id}>
            {t.name} · {t.country}
          </li>
        ))}
      </ul>
    </div>
  );
}
