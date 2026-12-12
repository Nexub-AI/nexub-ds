import * as React from 'react';
import { render, screen, fireEvent, renderHook } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import axe from 'axe-core';
import { DetailPanel, useDetailPanelMode, DETAIL_PANEL_QUERY } from './DetailPanel.js';

const original = window.matchMedia;
afterEach(() => {
  window.matchMedia = original;
});
// jsdom has no layout: answer the media query by hand.
const viewport = (wide: boolean) => {
  window.matchMedia = ((query: string) => ({
    matches: wide && query === DETAIL_PANEL_QUERY,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  })) as unknown as typeof window.matchMedia;
};

function Orders({ onModeChange }: { onModeChange?: (m: 'split' | 'page') => void }) {
  const [selected, setSelected] = React.useState<string | null>(null);
  return (
    <DetailPanel
      open={selected != null}
      onClose={() => setSelected(null)}
      title={`Order ${selected}`}
      panelKey={selected ?? undefined}
      panel={<p>Details of {selected}</p>}
      onModeChange={onModeChange}
    >
      <ul>
        {['A1', 'B2'].map((id) => (
          <li key={id}>
            <button type="button" onClick={() => setSelected(id)}>
              Row {id}
            </button>
          </li>
        ))}
      </ul>
    </DetailPanel>
  );
}

describe('DetailPanel', () => {
  it('≥ 1024px: opens beside the list, focus moves to the heading and back to the row on close', () => {
    viewport(true);
    render(<Orders />);
    const row = screen.getByRole('button', { name: 'Row A1' });
    row.focus();
    fireEvent.click(row);
    const panel = screen.getByRole('complementary', { name: 'Order A1' });
    expect(panel).toHaveClass('sticky', 'bg-[var(--color-pane)]');
    const heading = screen.getByRole('heading', { level: 2, name: 'Order A1' });
    expect(heading).toHaveFocus();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
    expect(row).toHaveFocus();
  });

  it('Escape closes and returns focus to the row that opened it', () => {
    viewport(true);
    render(<Orders />);
    const row = screen.getByRole('button', { name: 'Row B2' });
    row.focus();
    fireEvent.click(row);
    fireEvent.keyDown(screen.getByRole('heading', { name: 'Order B2' }), { key: 'Escape' });
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
    expect(row).toHaveFocus();
  });

  it('a new row while open moves focus to the heading again', () => {
    viewport(true);
    render(<Orders />);
    fireEvent.click(screen.getByRole('button', { name: 'Row A1' }));
    const b2 = screen.getByRole('button', { name: 'Row B2' });
    b2.focus();
    fireEvent.click(b2);
    expect(screen.getByRole('heading', { name: 'Order B2' })).toHaveFocus();
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(b2).toHaveFocus();
  });

  it('below 1024px: renders only the list and reports the page mode', () => {
    viewport(false);
    const onModeChange = vi.fn();
    render(<Orders onModeChange={onModeChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Row A1' }));
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
    expect(onModeChange).toHaveBeenLastCalledWith('page');
  });

  it('useDetailPanelMode follows the 1024px query', () => {
    viewport(true);
    expect(renderHook(() => useDetailPanelMode()).result.current).toBe('split');
    viewport(false);
    expect(renderHook(() => useDetailPanelMode()).result.current).toBe('page');
  });

  it('has no axe violations when open', async () => {
    viewport(true);
    const { container } = render(<Orders />);
    fireEvent.click(screen.getByRole('button', { name: 'Row A1' }));
    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });
});
