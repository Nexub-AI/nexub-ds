import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, act, waitFor } from '@testing-library/react';
import * as React from 'react';
import { ThemeProvider, ThemeScript, themeScriptSource, useTheme } from './ThemeProvider.js';
import { renderToString } from 'react-dom/server';
import { createSeedTheme } from '@nexub/tokens/seed';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function Consumer() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <span data-testid="resolved">{resolvedTheme}</span>
      <button onClick={() => setTheme('dark')}>dark</button>
      <button onClick={() => setTheme('light')}>light</button>
      <button onClick={() => setTheme('system')}>system</button>
    </div>
  );
}

// ─── Setup ────────────────────────────────────────────────────────────────────

beforeEach(() => {
  // Reset <html> attribute and localStorage before each test
  document.documentElement.removeAttribute('data-theme');
  document.documentElement.removeAttribute('data-expression');
  localStorage.clear();

  // Default matchMedia mock: light system preference
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-color-scheme: dark)' ? false : false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

// ─── Tests ────────────────────────────────────────────────────────────────────

describe('ThemeProvider', () => {
  it('13.0: defaults <html> to Calm but keeps an expression the app set', () => {
    const html = document.documentElement;
    const { unmount } = render(<ThemeProvider>x</ThemeProvider>);
    expect(html.getAttribute('data-expression')).toBe('calm');
    unmount();
    html.setAttribute('data-expression', 'vivid');
    render(<ThemeProvider>x</ThemeProvider>);
    expect(html.getAttribute('data-expression')).toBe('vivid');
  });

  it('defaultExpression="vivid" opts a marketing surface into Vivid', () => {
    render(<ThemeProvider defaultExpression="vivid">x</ThemeProvider>);
    expect(document.documentElement.getAttribute('data-expression')).toBe('vivid');
  });

  it('renders children', () => {
    render(
      <ThemeProvider>
        <span>hello</span>
      </ThemeProvider>,
    );
    expect(screen.getByText('hello')).toBeInTheDocument();
  });

  it('defaults to system mode', () => {
    render(
      <ThemeProvider>
        <Consumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('theme').textContent).toBe('system');
  });

  it('applies data-theme attribute to <html>', () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <Consumer />
      </ThemeProvider>,
    );
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('resolves system preference to light when prefers-color-scheme is light', () => {
    render(
      <ThemeProvider defaultTheme="system">
        <Consumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('resolved').textContent).toBe('light');
  });

  it('resolves system preference to dark when prefers-color-scheme is dark', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === '(prefers-color-scheme: dark)' ? true : false,
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    render(
      <ThemeProvider defaultTheme="system">
        <Consumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('resolved').textContent).toBe('dark');
  });

  it('persists theme to localStorage when changed', () => {
    render(
      <ThemeProvider storageKey="test-key">
        <Consumer />
      </ThemeProvider>,
    );
    act(() => {
      screen.getByText('dark').click();
    });
    expect(localStorage.getItem('test-key')).toBe('dark');
  });

  it('reads initial theme from localStorage', () => {
    localStorage.setItem('nexub-theme', 'dark');
    render(
      <ThemeProvider>
        <Consumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('theme').textContent).toBe('dark');
    expect(screen.getByTestId('resolved').textContent).toBe('dark');
  });

  it('removes data-theme in system mode so CSS media queries apply', () => {
    document.documentElement.setAttribute('data-theme', 'dark');
    render(
      <ThemeProvider defaultTheme="system">
        <Consumer />
      </ThemeProvider>,
    );
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });

  it('keeps the data-theme ThemeScript set while hydrating (never removes it)', () => {
    localStorage.setItem('nexub-theme', 'dark');
    document.documentElement.setAttribute('data-theme', 'dark');
    const observer = new MutationObserver(() => {});
    observer.observe(document.documentElement, { attributeFilter: ['data-theme'], attributeOldValue: true });
    render(
      <ThemeProvider defaultTheme="system">
        <Consumer />
      </ThemeProvider>,
    );
    // A record whose old value is null means the attribute was removed and set again.
    const oldValues = observer.takeRecords().map((r) => r.oldValue);
    observer.disconnect();
    expect(oldValues).not.toContain(null);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('updates data-theme when setTheme is called', () => {
    render(
      <ThemeProvider defaultTheme="light">
        <Consumer />
      </ThemeProvider>,
    );
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    act(() => {
      screen.getByText('dark').click();
    });
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('throws when useTheme is used outside ThemeProvider', () => {
    // Suppress expected React error output
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Consumer />)).toThrow(
      'useTheme must be used inside a <ThemeProvider>.',
    );
    spy.mockRestore();
  });
});

// ─── ThemeScript ──────────────────────────────────────────────────────────────

describe('glass dial', () => {
  function GlassConsumer() {
    const { glass, setGlass } = useTheme();
    return <button onClick={() => setGlass('off')}>{glass}</button>;
  }

  it('defaults to balanced and sets data-glass on <html>', () => {
    render(<ThemeProvider><GlassConsumer /></ThemeProvider>);
    expect(screen.getByRole('button')).toHaveTextContent('balanced');
    expect(document.documentElement.getAttribute('data-glass')).toBe('balanced');
  });

  it('persists the choice and restores it', () => {
    const { unmount } = render(<ThemeProvider><GlassConsumer /></ThemeProvider>);
    act(() => screen.getByRole('button').click());
    expect(document.documentElement.getAttribute('data-glass')).toBe('off');
    expect(localStorage.getItem('nexub-glass')).toBe('off');
    unmount();
    render(<ThemeProvider><GlassConsumer /></ThemeProvider>);
    expect(screen.getByRole('button')).toHaveTextContent('off');
  });
});

describe('ThemeScript', () => {
  it('applies the stored theme and product before paint', () => {
    localStorage.setItem('k', 'dark');
    localStorage.setItem('p', 'bookub');
    new Function(themeScriptSource('k', 'p'))();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.documentElement.getAttribute('data-product')).toBe('bookub');
    document.documentElement.removeAttribute('data-product');
  });

  it('accepts every app key in the product map, aliases included (10.3)', () => {
    for (const key of ['people', 'command-hub', 'payhub']) {
      localStorage.setItem('p', key);
      new Function(themeScriptSource('k', 'p'))();
      expect(document.documentElement.getAttribute('data-product')).toBe(key);
      document.documentElement.removeAttribute('data-product');
    }
  });

  it('ignores a stored product that has no theme (user-controlled storage)', () => {
    localStorage.setItem('p', '" onload=alert(1) x="');
    new Function(themeScriptSource('k', 'p'))();
    expect(document.documentElement.hasAttribute('data-product')).toBe(false);
    localStorage.setItem('p', 'base');
    new Function(themeScriptSource('k', 'p'))();
    expect(document.documentElement.hasAttribute('data-product')).toBe(false);
  });

  it('applies the stored glass intensity and ignores unknown values', () => {
    localStorage.setItem('nexub-glass', 'tinted');
    new Function(themeScriptSource('k'))();
    expect(document.documentElement.getAttribute('data-glass')).toBe('tinted');
    localStorage.setItem('nexub-glass', 'bogus');
    document.documentElement.removeAttribute('data-glass');
    new Function(themeScriptSource('k'))();
    expect(document.documentElement.hasAttribute('data-glass')).toBe(false);
  });

  it('applies a stored contrast level only when asked, and ignores unknown values', () => {
    const root = document.documentElement;
    localStorage.setItem('c', 'medium');
    new Function(themeScriptSource('k'))();
    expect(root.hasAttribute('data-contrast')).toBe(false);
    new Function(themeScriptSource('k', undefined, undefined, 'c'))();
    expect(root.getAttribute('data-contrast')).toBe('medium');
    root.removeAttribute('data-contrast');
    localStorage.setItem('c', 'bogus');
    new Function(themeScriptSource('k', undefined, undefined, 'c'))();
    expect(root.hasAttribute('data-contrast')).toBe(false);
  });

  it('ignores unknown stored values', () => {
    localStorage.setItem('nexub-theme', 'system');
    new Function(themeScriptSource('nexub-theme'))();
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });

  it('cannot be broken out of by a hostile storage key, and passes the nonce', () => {
    const html = renderToString(<ThemeScript storageKey={'</script><script>alert(1)//'} nonce="abc" />);
    expect(html).not.toContain('</script><script>');
    expect(html).toContain('nonce="abc"');
  });
});

// ─── Seed theming ─────────────────────────────────────────────────────────────

describe('seed theming', () => {
  const root = document.documentElement;
  const prop = (name: string) => root.style.getPropertyValue(name);

  beforeEach(() => {
    root.removeAttribute('style');
    root.removeAttribute('data-contrast');
  });

  it('applies the seeded primary roles on <html> via the CSSOM', async () => {
    render(<ThemeProvider seed="#4099f1"><span /></ThemeProvider>);
    const expected = createSeedTheme('#4099f1');
    await waitFor(() => expect(prop('--color-primary')).toBe(expected['--color-primary']));
    for (const [name, value] of Object.entries(expected)) expect(prop(name)).toBe(value);
  });

  it('follows data-contrast changes', async () => {
    render(<ThemeProvider seed="#7b1fa2"><span /></ThemeProvider>);
    await waitFor(() => expect(prop('--color-primary')).toBe(createSeedTheme('#7b1fa2')['--color-primary']));
    root.setAttribute('data-contrast', 'high');
    const high = createSeedTheme('#7b1fa2', { contrast: 'high' })['--color-primary'];
    await waitFor(() => expect(prop('--color-primary')).toBe(high));
  });

  it('cleans up on seed/target change and on unmount', async () => {
    const { rerender, unmount } = render(<ThemeProvider seed="#ff0000"><span /></ThemeProvider>);
    await waitFor(() => expect(prop('--color-primary')).toBe(createSeedTheme('#ff0000')['--color-primary']));
    rerender(<ThemeProvider seed="#00e5ff" seedTarget="tertiary"><span /></ThemeProvider>);
    await waitFor(() => expect(prop('--color-tertiary')).toBe(createSeedTheme('#00e5ff', { target: 'tertiary' })['--color-tertiary']));
    expect(prop('--color-primary')).toBe('');
    expect(prop('--color-inverse-primary')).toBe('');
    unmount();
    expect(root.getAttribute('style') ?? '').toBe('');
  });

  it('logs an invalid seed once and sets nothing', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<ThemeProvider seed="not-a-colour"><span>ok</span></ThemeProvider>);
    expect(screen.getByText('ok')).toBeInTheDocument();
    await waitFor(() => expect(spy).toHaveBeenCalledTimes(1));
    root.setAttribute('data-contrast', 'high');
    await new Promise((r) => setTimeout(r, 0));
    expect(spy).toHaveBeenCalledTimes(1);
    expect(root.getAttribute('style') ?? '').toBe('');
    spy.mockRestore();
  });

  it('renders no style attribute on the server', () => {
    const html = renderToString(<ThemeProvider seed="#4099f1"><span>x</span></ThemeProvider>);
    expect(html).not.toContain('style=');
  });
});
