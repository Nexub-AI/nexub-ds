import * as React from 'react';
import { renderToString } from 'react-dom/server';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { NexubProvider } from '../NexubProvider/NexubProvider.js';
import { WorldMap } from './WorldMap.js';

const points = [
  { country: 'SG', value: 42, label: '42 tenants' },
  { country: 'US', value: 1200 },
  { country: 'DE', value: 3 },
];

const radiusOf = (container: HTMLElement, code: string) =>
  Number(container.querySelector(`[data-country="${code}"] [data-world-map-point]`)!.getAttribute('r'));

afterEach(() => vi.restoreAllMocks());

describe('WorldMap', () => {
  it('draws the land as dots and one highlighted point per country, in a named figure', async () => {
    const { container } = render(<WorldMap points={points} />);
    expect(screen.getByRole('figure', { name: 'World map' })).toBeInTheDocument();
    const svg = container.querySelector('svg')!;
    expect(svg.getAttribute('viewBox')).toBe('0 0 720 360');
    expect(svg.getAttribute('class')).toContain('w-full');
    const land = svg.querySelector('path[aria-hidden="true"]')!;
    // One zero-length, round-capped segment per land dot.
    expect(land.getAttribute('stroke-linecap')).toBe('round');
    expect(land.getAttribute('d')!.match(/h0/g)!.length).toBeGreaterThan(4000);
    expect(container.querySelectorAll('[data-world-map-point]')).toHaveLength(3);
    const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
    expect(violations.map((v) => v.id)).toEqual([]);
  });

  it('sizes points on a square-root scale between the minimum and maximum radius', () => {
    const { container } = render(
      <WorldMap points={[{ country: 'US', value: 400 }, { country: 'IN', value: 100 }, { country: 'FR', value: 0 }]} />,
    );
    expect(radiusOf(container, 'US')).toBe(10); // the largest value: maximum
    expect(radiusOf(container, 'IN')).toBe(6.5); // a quarter of the value: half the extra radius (3 + 7 × √0.25)
    expect(radiusOf(container, 'FR')).toBe(3); // zero: minimum
  });

  it('skips unknown codes with a development warning, and takes lower-case codes', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(<WorldMap points={[{ country: 'ZZ', value: 5 }, { country: 'sg', value: 2 }, { country: 'AQ', value: 1 }]} />);
    expect(container.querySelectorAll('[data-world-map-point]')).toHaveLength(1);
    expect(container.querySelector('[data-country="SG"]')).not.toBeNull();
    expect(warn).toHaveBeenCalledOnce();
    expect(warn.mock.calls[0]![0]).toContain('ZZ, AQ');
  });

  it('puts every point in the tab order, largest first, and Enter or Space calls onSelect with the code', async () => {
    const onSelect = vi.fn();
    render(<WorldMap points={points} onSelect={onSelect} />);
    const user = userEvent.setup();
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'United States: 1,200' }));
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Singapore: 42 tenants' }));
    await user.keyboard('{Enter}');
    expect(onSelect).toHaveBeenLastCalledWith('SG');
    await user.tab();
    await user.keyboard(' ');
    expect(onSelect).toHaveBeenLastCalledWith('DE');
    await user.click(screen.getByRole('button', { name: 'United States: 1,200' }));
    expect(onSelect).toHaveBeenLastCalledWith('US');
  });

  it('without onSelect the points are focusable named images, not buttons', () => {
    render(<WorldMap points={points} />);
    expect(screen.queryByRole('button')).toBeNull();
    const sg = screen.getByRole('img', { name: 'Singapore: 42 tenants' });
    expect(sg).toHaveAttribute('tabindex', '0');
  });

  it('shows a tooltip with the flag, country name and label or formatted value on hover and focus', () => {
    const { container } = render(<WorldMap points={points} formatValue={(v) => `${v} orgs`} />);
    const tooltip = () => container.querySelector('[data-world-map-tooltip]');
    expect(tooltip()).toBeNull();
    const sg = container.querySelector('[data-country="SG"]')!;
    fireEvent.pointerEnter(sg);
    expect(tooltip()!.textContent).toBe('🇸🇬 Singapore · 42 tenants');
    expect(tooltip()).toHaveAttribute('aria-hidden', 'true');
    fireEvent.pointerLeave(sg);
    expect(tooltip()).toBeNull();
    fireEvent.focus(container.querySelector('[data-country="US"]')!);
    expect(tooltip()!.textContent).toBe('🇺🇸 United States · 1200 orgs');
    fireEvent.keyDown(container.querySelector('[data-country="US"]')!, { key: 'Escape' });
    expect(tooltip()).toBeNull();
  });

  it('names countries in the provider locale', () => {
    render(
      <NexubProvider locale="de">
        <WorldMap points={[{ country: 'DE', value: 1234 }]} ariaLabel="Mandanten" />
      </NexubProvider>,
    );
    expect(screen.getByRole('img', { name: 'Deutschland: 1.234' })).toBeInTheDocument();
  });

  it('lists every point in a visually hidden table captioned with the map name', () => {
    render(<WorldMap points={points} ariaLabel="Tenants by country" />);
    const table = screen.getByRole('table', { name: 'Tenants by country' });
    expect(table).toHaveClass('sr-only');
    const rows = within(table).getAllByRole('row').map((r) => r.textContent);
    expect(rows).toEqual(['CountryValue', 'United States1,200', 'Singapore42 tenants', 'Germany3']);
  });

  it('empty: the map with a visible "No data" and no table', () => {
    const { container } = render(<WorldMap points={[]} />);
    expect(screen.getByText('No data')).toBeInTheDocument();
    expect(screen.queryByRole('table')).toBeNull();
    expect(container.querySelector('path')).not.toBeNull();
  });

  it('renders on the server without style attributes, passes className and attributes through', () => {
    const html = renderToString(<WorldMap points={points} className="max-w-xl" data-testid="map" />);
    expect(html).not.toContain('style=');
    expect(html).toContain('max-w-xl');
    expect(html).toContain('data-testid="map"');
  });
});
