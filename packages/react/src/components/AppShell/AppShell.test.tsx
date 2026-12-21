import * as React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { AppShell } from './AppShell.js';

describe('AppShell', () => {
  it('Main is a positioning context, so absolute children and sr-only labels stay inside it (12.2)', () => {
    render(<AppShell.Main className="p-4">Page</AppShell.Main>);
    const main = screen.getByRole('main');
    expect(main).toHaveClass('relative', 'flex-1', 'overflow-y-auto', 'p-4');
  });

  it('renders root element', () => {
    render(<AppShell.Root data-testid="root" />);
    expect(screen.getByTestId('root')).toBeInTheDocument();
  });

  it('renders header slot', () => {
    render(
      <AppShell.Root>
        <AppShell.Header data-testid="header">Header content</AppShell.Header>
      </AppShell.Root>,
    );
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByText('Header content')).toBeInTheDocument();
  });

  it('renders sidebar slot', () => {
    render(
      <AppShell.Root>
        <AppShell.Body>
          <AppShell.Sidebar data-testid="sidebar">Sidebar content</AppShell.Sidebar>
        </AppShell.Body>
      </AppShell.Root>,
    );
    expect(screen.getByTestId('sidebar')).toBeInTheDocument();
    expect(screen.getByText('Sidebar content')).toBeInTheDocument();
  });

  it('renders main slot', () => {
    render(
      <AppShell.Root>
        <AppShell.Body>
          <AppShell.Main data-testid="main">Page content</AppShell.Main>
        </AppShell.Body>
      </AppShell.Root>,
    );
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByText('Page content')).toBeInTheDocument();
  });

  it('forwards className on Root', () => {
    render(<AppShell.Root className="custom-class" data-testid="root" />);
    expect(screen.getByTestId('root')).toHaveClass('custom-class');
  });

  it('forwards ref on Root', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<AppShell.Root ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  describe('mobile navigation drawer (10.6)', () => {
    const shell = (props: React.ComponentProps<typeof AppShell.Root> = {}) => (
      <AppShell.Root {...props}>
        <AppShell.Header>
          <AppShell.NavTrigger label="Open navigation" drawerBelow="lg" />
        </AppShell.Header>
        <AppShell.Body>
          <AppShell.Sidebar data-testid="slot" drawerBelow="lg" drawerLabel="Navigation">
            <a href="#reports">Reports</a>
            <button type="button">Not a link</button>
          </AppShell.Sidebar>
        </AppShell.Body>
      </AppShell.Root>
    );

    it('without drawerBelow the slot is unchanged and there is no drawer', () => {
      render(
        <AppShell.Root>
          <AppShell.Sidebar data-testid="slot">Nav</AppShell.Sidebar>
        </AppShell.Root>,
      );
      expect(screen.getByTestId('slot').className).toBe('shrink-0 overflow-y-auto');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('hides the slot and shows the trigger below the breakpoint only (CSS)', () => {
      render(shell());
      expect(screen.getByTestId('slot')).toHaveClass('max-lg:hidden');
      const trigger = screen.getByRole('button', { name: 'Open navigation' });
      expect(trigger).toHaveClass('lg:hidden');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('the trigger opens the sidebar in a drawer; a link inside closes it', async () => {
      const onOpenChange = vi.fn();
      render(shell({ onOpenChange }));
      fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
      const dialog = await screen.findByRole('dialog', { name: 'Navigation' });
      expect(onOpenChange).toHaveBeenLastCalledWith(true);
      expect(dialog).toHaveClass('lg:hidden');

      const inDrawer = (name: string, role: 'link' | 'button') =>
        screen.getAllByRole(role, { name, hidden: true }).find((el) => dialog.contains(el))!;
      fireEvent.click(inDrawer('Not a link', 'button'));
      expect(onOpenChange).toHaveBeenCalledTimes(1);
      fireEvent.click(inDrawer('Reports', 'link'));
      expect(onOpenChange).toHaveBeenLastCalledWith(false);
      await waitFor(() => expect(dialog).toHaveAttribute('data-state', 'closed'));
    });

    it('open on Root controls the drawer', async () => {
      const { rerender } = render(shell({ open: true }));
      const dialog = await screen.findByRole('dialog', { name: 'Navigation' });
      expect(dialog).toHaveAttribute('data-state', 'open');
      rerender(shell({ open: false }));
      await waitFor(() => expect(dialog).toHaveAttribute('data-state', 'closed'));
    });
  });
});

describe('AppShell.Content (13.2 page panel)', () => {
  it('is a card panel: card bg, card-edge border, 20px radius, 32px sides, 28px top', () => {
    render(<AppShell.Content data-testid="panel">Body</AppShell.Content>);
    const panel = screen.getByTestId('panel');
    expect(panel).toHaveAttribute('data-nx', 'app-shell-content');
    expect(panel).toHaveClass(
      'bg-[var(--color-card)]',
      'border',
      'border-[color:var(--color-card-edge)]',
      'rounded-[1.25rem]',
      'px-8',
      'pt-7',
      'pb-8',
      'max-sm:px-4',
      'min-h-0',
      'flex-1',
      'overflow-y-auto',
    );
    expect(panel.className).not.toMatch(/shadow/);
  });

  it('renders header, then toolbar (a wrapping 12px-gap row), then children', () => {
    render(
      <AppShell.Content header={<h1>Orders</h1>} toolbar={<input aria-label="Search" />}>
        <p>Rows</p>
      </AppShell.Content>,
    );
    const heading = screen.getByRole('heading', { name: 'Orders' });
    const search = screen.getByRole('textbox', { name: 'Search' });
    const rows = screen.getByText('Rows');
    expect(search.parentElement).toHaveClass('flex', 'flex-wrap', 'gap-3');
    expect(heading.compareDocumentPosition(search) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(search.compareDocumentPosition(rows) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('omits the toolbar row without the prop', () => {
    render(<AppShell.Content data-testid="panel"><p>Rows</p></AppShell.Content>);
    expect(screen.getByTestId('panel').children).toHaveLength(1);
  });

  it('Bleed marks a full-width section; the panel cancels its side padding for it', () => {
    render(
      <AppShell.Content data-testid="panel">
        <AppShell.Bleed data-testid="bleed">Table</AppShell.Bleed>
      </AppShell.Content>,
    );
    expect(screen.getByTestId('bleed')).toHaveAttribute('data-bleed');
    expect(screen.getByTestId('panel')).toHaveClass('[&>[data-bleed]]:-mx-8', 'max-sm:[&>[data-bleed]]:-mx-4');
  });

  it('Main frames a Content panel by 16px', () => {
    render(
      <AppShell.Main>
        <AppShell.Content>Body</AppShell.Content>
      </AppShell.Main>,
    );
    expect(screen.getByRole('main')).toHaveClass('has-[>[data-nx=app-shell-content]]:p-4');
  });

  it('is also exported as AppShellContent and AppShellBleed', async () => {
    const mod = await import('./index.js');
    expect(mod.AppShellContent).toBe(AppShell.Content);
    expect(mod.AppShellBleed).toBe(AppShell.Bleed);
  });
});
