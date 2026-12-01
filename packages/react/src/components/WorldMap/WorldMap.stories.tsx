import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { NexubProvider } from '../NexubProvider/NexubProvider.js';
import { WorldMap } from './index.js';

const meta: Meta<typeof WorldMap> = {
  title: 'Components/WorldMap',
  component: WorldMap,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof meta>;

const tenants = [
  { country: 'US', value: 128 },
  { country: 'GB', value: 64 },
  { country: 'SG', value: 42 },
  { country: 'IN', value: 37 },
  { country: 'DE', value: 21 },
  { country: 'BR', value: 12 },
  { country: 'AU', value: 9 },
  { country: 'AE', value: 4 },
  { country: 'NG', value: 1 },
].map((p) => ({ ...p, label: `${p.value} ${p.value === 1 ? 'tenant' : 'tenants'}` }));

const many = [
  'US', 'CA', 'MX', 'BR', 'AR', 'CL', 'CO', 'PE', 'GB', 'IE', 'FR', 'ES', 'PT', 'DE', 'NL', 'BE', 'CH', 'IT', 'AT', 'PL',
  'SE', 'NO', 'FI', 'DK', 'CZ', 'GR', 'TR', 'EG', 'MA', 'NG', 'KE', 'ZA', 'AE', 'SA', 'IL', 'IN', 'PK', 'BD', 'LK', 'TH',
  'VN', 'MY', 'SG', 'ID', 'PH', 'CN', 'HK', 'TW', 'KR', 'JP', 'AU', 'NZ',
].map((country, i) => ({ country, value: Math.round(400 / (i + 1)) + 1 }));

/** Tenants by country: one dot per country, sized by count, with a tooltip on hover or focus. */
export const Default: Story = {
  render: () => (
    <div className="max-w-3xl">
      <WorldMap ariaLabel="Tenants by country" points={tenants} />
    </div>
  ),
};

/** Fifty-odd countries: small dots draw over large ones, and Tab goes from the largest down. */
export const ManyPoints: Story = {
  render: () => (
    <div className="max-w-3xl">
      <WorldMap ariaLabel="Workspaces by country" points={many} />
    </div>
  ),
};

/** One country gets the maximum radius. */
export const SinglePoint: Story = {
  render: () => (
    <div className="max-w-3xl">
      <WorldMap ariaLabel="Tenants by country" points={[{ country: 'SG', value: 42, label: '42 tenants' }]} />
    </div>
  ),
};

/** The dark theme: land, points and tooltip come from the colour tokens. */
export const Dark: Story = {
  globals: { theme: 'dark' },
  render: () => (
    <div className="max-w-3xl">
      <WorldMap ariaLabel="Tenants by country" points={tenants} />
    </div>
  ),
};

/** Arabic: country names and numbers follow the provider locale; the map itself never mirrors. */
export const RightToLeft: Story = {
  render: () => (
    <NexubProvider locale="ar" messages={{ worldMap: 'خريطة العالم', worldMapCountry: 'الدولة', chartValue: 'القيمة' }}>
      <div dir="rtl" className="max-w-3xl">
        <WorldMap points={tenants.map(({ country, value }) => ({ country, value }))} />
      </div>
    </NexubProvider>
  ),
};

/** No points yet: the map with a "No data" note. */
export const Empty: Story = {
  render: () => (
    <div className="max-w-3xl">
      <WorldMap ariaLabel="Tenants by country" points={[]} />
    </div>
  ),
};

/** onSelect: click a dot, or Tab to it and press Enter, to filter by country. */
export const Selectable: Story = {
  render: function Render() {
    const [country, setCountry] = React.useState<string | null>(null);
    return (
      <div className="flex max-w-3xl flex-col gap-3">
        <WorldMap ariaLabel="Tenants by country" points={tenants} onSelect={setCountry} />
        <p className="m-0 text-body-md text-on-surface" aria-live="polite">
          {country ? `Showing tenants in ${country}` : 'Select a country'}
        </p>
      </div>
    );
  },
};
