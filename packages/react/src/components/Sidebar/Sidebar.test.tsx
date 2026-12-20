import * as React from 'react';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { Sidebar } from './Sidebar.js';

describe('Sidebar', () => {
  it('Footer stays pinned to the bottom of the scrolling sidebar', () => {
    render(
      <Sidebar.Root>
        <Sidebar.Footer>v1.2.0</Sidebar.Footer>
      </Sidebar.Root>,
    );
    const footer = screen.getByText('v1.2.0');
    expect(screen.getByRole('navigation')).toContainElement(footer);
    expect(footer).toHaveClass('sticky', 'bottom-0', 'bg-[var(--color-ground)]', 'border-t');
  });

  it('renders a labelled navigation landmark', () => {
    render(<Sidebar.Root />);
    expect(screen.getByRole('navigation', { name: 'Sidebar' })).toBeInTheDocument();
  });

  it('asChild renders the router link element with the item content', () => {
    render(
      <Sidebar.Root>
        <Sidebar.Item asChild active icon={<svg />}>
          <button type="button">Dashboard</button>
        </Sidebar.Item>
      </Sidebar.Root>,
    );
    const el = screen.getByRole('button', { name: 'Dashboard' });
    expect(el).toHaveAttribute('aria-current', 'page');
    expect(el.querySelector('svg')).toBeInTheDocument();
  });

  it('expanded items keep the native title and no tooltip', () => {
    render(
      <Sidebar.Root>
        <Sidebar.Item href="#" icon={<svg />}>Settings</Sidebar.Item>
      </Sidebar.Root>,
    );
    expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute('title', 'Settings');
  });

  it('collapsed items keep their accessible name and show the label in a tooltip, not a title (10.6)', async () => {
    render(
      <Sidebar.Root collapsed>
        <Sidebar.Item href="#" icon={<svg />}>Settings</Sidebar.Item>
        <Sidebar.Item href="#" icon={<svg />}><b>Rich</b></Sidebar.Item>
      </Sidebar.Root>,
    );
    // The tooltip module loads lazily; the native title is the fallback until then.
    await waitFor(() => expect(screen.getByRole('link', { name: 'Settings' })).not.toHaveAttribute('title'));
    act(() => screen.getByRole('link', { name: 'Settings' }).focus());
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Settings');
    // A label that is not a string gets neither.
    expect(screen.getByRole('link', { name: 'Rich' })).not.toHaveAttribute('title');
  });

  describe('collapseBelow (10.6)', () => {
    const original = window.matchMedia;
    afterEach(() => {
      window.matchMedia = original;
    });
    // jsdom has no layout: answer the media query by hand.
    const mockViewport = (narrow: boolean) => {
      const queries: string[] = [];
      window.matchMedia = ((query: string) => {
        queries.push(query);
        return { matches: narrow, media: query, addEventListener() {}, removeEventListener() {} };
      }) as unknown as typeof window.matchMedia;
      return queries;
    };

    it('collapses below the breakpoint and marks the breakpoint for the CSS width', () => {
      const queries = mockViewport(true);
      render(<Sidebar.Root collapseBelow="lg" />);
      const nav = screen.getByRole('navigation');
      expect(nav).toHaveAttribute('data-collapsed', 'true');
      expect(nav).toHaveAttribute('data-collapse-below', 'lg');
      expect(queries).toContain('(max-width: 63.99rem)');
    });

    it('stays expanded above the breakpoint', () => {
      mockViewport(false);
      render(<Sidebar.Root collapseBelow="md" />);
      expect(screen.getByRole('navigation')).toHaveAttribute('data-collapsed', 'false');
    });

    it('controlled collapsed always wins', () => {
      mockViewport(true);
      render(<Sidebar.Root collapseBelow="md" collapsed={false} />);
      const nav = screen.getByRole('navigation');
      expect(nav).toHaveAttribute('data-collapsed', 'false');
      expect(nav).not.toHaveAttribute('data-collapse-below');
    });

    it('without the prop nothing changes', () => {
      mockViewport(true);
      render(<Sidebar.Root />);
      const nav = screen.getByRole('navigation');
      expect(nav).toHaveAttribute('data-collapsed', 'false');
      expect(nav).not.toHaveAttribute('data-collapse-below');
    });
  });

  it('renders group with label', () => {
    render(
      <Sidebar.Root>
        <Sidebar.Group label="Navigation">
          <Sidebar.Item href="#">Home</Sidebar.Item>
        </Sidebar.Group>
      </Sidebar.Root>,
    );
    expect(screen.getByText('Navigation')).toBeInTheDocument();
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  it('renders item with href', () => {
    render(<Sidebar.Item href="/dashboard">Dashboard</Sidebar.Item>);
    const link = screen.getByRole('link', { name: /dashboard/i });
    expect(link).toHaveAttribute('href', '/dashboard');
  });

  it('active item has aria-current="page"', () => {
    render(<Sidebar.Item href="/" active>Home</Sidebar.Item>);
    expect(screen.getByRole('link')).toHaveAttribute('aria-current', 'page');
  });

  it('collapsed prop adds data-collapsed attribute', () => {
    render(<Sidebar.Root collapsed data-testid="sidebar" />);
    expect(screen.getByTestId('sidebar')).toHaveAttribute('data-collapsed', 'true');
  });

  it('forwards className on Root', () => {
    render(<Sidebar.Root className="custom-class" data-testid="sidebar" />);
    expect(screen.getByTestId('sidebar')).toHaveClass('custom-class');
  });

  it('forwards ref on Root', () => {
    const ref = React.createRef<HTMLElement>();
    render(<Sidebar.Root ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLElement);
  });
});

describe('Sidebar.Header', () => {
  it('renders the logo and a trailing status that can wrap under it', () => {
    render(
      <Sidebar.Root>
        <Sidebar.Header status={<span>Live</span>}>
          <span>LOGO</span>
        </Sidebar.Header>
      </Sidebar.Root>,
    );
    const header = screen.getByText('LOGO').parentElement!.parentElement!;
    expect(header).toHaveClass('flex-wrap');
    expect(screen.getByText('Live')).toBeInTheDocument();
  });

  it('keeps the status announced when collapsed', () => {
    render(
      <Sidebar.Root collapsed>
        <Sidebar.Header status={<span>Live</span>}>
          <span>LOGO</span>
        </Sidebar.Header>
      </Sidebar.Root>,
    );
    expect(screen.getByText('Live').parentElement).toHaveClass('group-data-[collapsed=true]/sidebar:sr-only');
  });
});

describe('Sidebar 10.3', () => {
  it('accent scopes the sidebar to an app or division; items carry the styling hook', () => {
    const { rerender } = render(
      <Sidebar.Root accent="payub">
        <Sidebar.Item active href="/a">Home</Sidebar.Item>
      </Sidebar.Root>,
    );
    expect(screen.getByRole('navigation')).toHaveAttribute('data-product', 'payub');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('data-nx', 'nav-item');
    rerender(<Sidebar.Root accent="fintech" />);
    expect(screen.getByRole('navigation')).toHaveAttribute('data-division', 'fintech');
  });

  it('positions the (decorative) marker on the active item', () => {
    render(
      <Sidebar.Root>
        <Sidebar.Item href="/a">Home</Sidebar.Item>
        <Sidebar.Item active href="/b">Reports</Sidebar.Item>
      </Sidebar.Root>,
    );
    const nav = screen.getByRole('navigation');
    expect(nav.style.getPropertyValue('--nx-ind-o')).toBe('1');
    const marker = nav.querySelector('.nx-nav-marker')!;
    expect(marker).toHaveAttribute('aria-hidden', 'true');
  });

  describe('collapsible Group (12.2)', () => {
    it('without collapsible the label stays a plain heading text (unchanged)', () => {
      render(
        <Sidebar.Root>
          <Sidebar.Group label="Main"><Sidebar.Item href="#">Home</Sidebar.Item></Sidebar.Group>
        </Sidebar.Root>,
      );
      expect(screen.queryByRole('button')).toBeNull();
      expect(screen.getByText('Main').tagName).toBe('P');
    });

    it('the label is a button with aria-expanded / aria-controls; Enter and Space toggle it', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(
        <Sidebar.Root>
          <Sidebar.Group label="Admin" collapsible onOpenChange={onOpenChange}>
            <Sidebar.Item href="#">Team</Sidebar.Item>
          </Sidebar.Group>
        </Sidebar.Root>,
      );
      const toggle = screen.getByRole('button', { name: 'Admin' });
      expect(toggle).toHaveAttribute('aria-expanded', 'true');
      const region = document.getElementById(toggle.getAttribute('aria-controls')!)!;
      expect(region).toContainElement(screen.getByRole('link', { name: 'Team' }));
      expect(region).not.toHaveAttribute('inert');

      toggle.focus();
      await user.keyboard('{Enter}');
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
      expect(onOpenChange).toHaveBeenLastCalledWith(false);
      expect(region).toHaveAttribute('inert');
      expect(region).toHaveClass('grid-rows-[0fr]');

      await user.keyboard(' ');
      expect(toggle).toHaveAttribute('aria-expanded', 'true');
      expect(onOpenChange).toHaveBeenLastCalledWith(true);
      expect(region).toHaveClass('grid-rows-[1fr]', 'motion-reduce:transition-none');
    });

    it('defaultOpen={false} starts shut; open is controlled', async () => {
      const user = userEvent.setup();
      const { rerender } = render(
        <Sidebar.Root>
          <Sidebar.Group label="Admin" collapsible defaultOpen={false}><Sidebar.Item href="#">Team</Sidebar.Item></Sidebar.Group>
        </Sidebar.Root>,
      );
      expect(screen.getByRole('button', { name: 'Admin' })).toHaveAttribute('aria-expanded', 'false');

      const onOpenChange = vi.fn();
      rerender(
        <Sidebar.Root>
          <Sidebar.Group label="Admin" collapsible open onOpenChange={onOpenChange}><Sidebar.Item href="#">Team</Sidebar.Item></Sidebar.Group>
        </Sidebar.Root>,
      );
      const toggle = screen.getByRole('button', { name: 'Admin' });
      expect(toggle).toHaveAttribute('aria-expanded', 'true');
      await user.click(toggle);
      expect(onOpenChange).toHaveBeenCalledWith(false);
      // Controlled: stays open until the parent says otherwise.
      expect(toggle).toHaveAttribute('aria-expanded', 'true');
    });

    it('in the icon rail the group stays open and the toggle is hidden', () => {
      render(
        <Sidebar.Root collapsed>
          <Sidebar.Group label="Admin" collapsible defaultOpen={false}><Sidebar.Item href="#" icon={<svg />}>Team</Sidebar.Item></Sidebar.Group>
        </Sidebar.Root>,
      );
      const toggle = screen.getByRole('button', { name: 'Admin', hidden: true });
      expect(toggle).toHaveClass('group-data-[collapsed=true]/sidebar:hidden');
      expect(toggle).toHaveAttribute('aria-expanded', 'true');
      expect(document.getElementById(toggle.getAttribute('aria-controls')!)).not.toHaveAttribute('inert');
    });

    it('has no axe violations', async () => {
      const { container } = render(
        <Sidebar.Root>
          <Sidebar.Group label="Admin" collapsible defaultOpen={false}><Sidebar.Item href="#">Team</Sidebar.Item></Sidebar.Group>
        </Sidebar.Root>,
      );
      const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
      expect(violations).toEqual([]);
    });
  });

  describe('13.1 / 13.2', () => {
    it('sits on the ground; the active top item is a 36px selected fill, on-surface, semibold (13.2)', () => {
      render(
        <Sidebar.Root>
          <Sidebar.Item href="/a" active icon={<svg />}>
            Orders
          </Sidebar.Item>
          <Sidebar.Item href="/b">Returns</Sidebar.Item>
        </Sidebar.Root>,
      );
      expect(screen.getByRole('navigation')).toHaveClass('bg-[var(--color-ground)]');
      const active = screen.getByRole('link', { name: 'Orders' });
      expect(active).toHaveClass(
        'h-9',
        'text-label-lg',
        'rounded-[0.625rem]',
        'bg-[var(--nav-active-bg,var(--color-selected))]',
        'text-[var(--nav-active-fg,var(--color-on-surface))]',
        'font-semibold',
      );
      // 13.2: no card lift any more.
      expect(active).not.toHaveClass('shadow-[var(--elevation-card)]');
      // The icon box is 18px.
      expect(active.querySelector('svg')!.parentElement).toHaveClass('size-[1.125rem]');
      expect(screen.getByRole('link', { name: 'Returns' })).toHaveClass('text-[var(--color-on-surface-variant)]');
    });

    it('level="sub": 32px, 13px, text lined up with the top label, active like a top item', () => {
      render(
        <Sidebar.Root>
          <Sidebar.Item href="/o" level="sub" active>
            Open
          </Sidebar.Item>
          <Sidebar.Item href="/c" level="sub">
            Closed
          </Sidebar.Item>
        </Sidebar.Root>,
      );
      const active = screen.getByRole('link', { name: 'Open' });
      expect(active).toHaveAttribute('data-level', 'sub');
      expect(active).toHaveAttribute('aria-current', 'page');
      // 12px pad + 18px icon + 12px gap = 2.625rem.
      expect(active).toHaveClass('ps-[2.625rem]', 'h-control-sm', 'text-label-md', 'bg-[var(--nav-active-bg,var(--color-selected))]', 'font-semibold');
      expect(screen.getByRole('link', { name: 'Closed' })).not.toHaveClass('bg-[var(--nav-active-bg,var(--color-selected))]');
    });
  });
});

describe('Sidebar 13.2', () => {
  it('Search renders a 36px search input named by its placeholder, with a ⌘K hint', () => {
    render(
      <Sidebar.Root>
        <Sidebar.Search />
      </Sidebar.Root>,
    );
    const input = screen.getByRole('searchbox', { name: 'Search' });
    expect(input).toHaveAttribute('placeholder', 'Search');
    const field = input.parentElement!;
    expect(field).toHaveClass('h-9', 'rounded-[0.625rem]');
    const kbd = field.querySelector('kbd')!;
    expect(kbd).toHaveTextContent('⌘K');
    expect(kbd).toHaveAttribute('aria-hidden', 'true');
    expect(field.parentElement).toHaveClass('pt-2.5', 'pb-3.5', 'group-data-[collapsed=true]/sidebar:hidden');
  });

  it('Search passes input props through; shortcut and aria-label are configurable', async () => {
    const user = userEvent.setup();
    const onFocus = vi.fn();
    const onClick = vi.fn();
    const ref = React.createRef<HTMLInputElement>();
    render(
      <Sidebar.Root>
        <Sidebar.Search ref={ref} aria-label="Search mail" placeholder="Find" shortcut="/" readOnly onFocus={onFocus} onClick={onClick} />
        <Sidebar.Search placeholder="Other" shortcut={null} />
      </Sidebar.Root>,
    );
    const input = screen.getByRole('searchbox', { name: 'Search mail' });
    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute('readonly');
    expect(input.parentElement!.querySelector('kbd')).toHaveTextContent('/');
    await user.click(input);
    expect(onFocus).toHaveBeenCalled();
    expect(onClick).toHaveBeenCalled();
    expect(screen.getByRole('searchbox', { name: 'Other' }).parentElement!.querySelector('kbd')).toBeNull();
  });

  it('Top slot has 12px around it and drops its bottom space when Search follows', () => {
    render(
      <Sidebar.Root>
        <Sidebar.Top>
          <button type="button">Create</button>
        </Sidebar.Top>
      </Sidebar.Root>,
    );
    const top = screen.getByRole('button', { name: 'Create' }).parentElement!;
    expect(top).toHaveAttribute('data-nx-part', 'top');
    expect(top).toHaveClass('py-3', '[&:has(+[data-nx-part=search])]:pb-0');
  });

  it('collapsible group: 12px/600 muted label button toggles aria-expanded and hides its items', async () => {
    const user = userEvent.setup();
    render(
      <Sidebar.Root>
        <Sidebar.Group label="Workspace" collapsible>
          <Sidebar.Item href="#">Inbox</Sidebar.Item>
        </Sidebar.Group>
      </Sidebar.Root>,
    );
    const toggle = screen.getByRole('button', { name: 'Workspace' });
    expect(toggle).toHaveClass('text-label-sm', 'font-semibold', 'text-[var(--color-on-surface-muted)]', 'min-h-8');
    const chevron = toggle.querySelector('svg')!;
    expect(chevron).not.toHaveClass('-rotate-90');
    expect(screen.getByRole('link', { name: 'Inbox' })).toBeInTheDocument();
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(chevron).toHaveClass('-rotate-90');
    // inert: the items leave the a11y tree.
    expect(document.getElementById(toggle.getAttribute('aria-controls')!)).toHaveAttribute('inert');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
  });

  it('Footer renders its items and pins them to the bottom', () => {
    render(
      <Sidebar.Root>
        <Sidebar.Group label="Main">
          <Sidebar.Item href="#">Home</Sidebar.Item>
        </Sidebar.Group>
        <Sidebar.Footer data-testid="footer">
          <Sidebar.Item href="#">Trash</Sidebar.Item>
          <Sidebar.Item href="#">Settings</Sidebar.Item>
        </Sidebar.Footer>
      </Sidebar.Root>,
    );
    const footer = screen.getByTestId('footer');
    expect(footer).toContainElement(screen.getByRole('link', { name: 'Trash' }));
    expect(footer).toContainElement(screen.getByRole('link', { name: 'Settings' }));
    expect(footer).toHaveClass('mt-auto', 'flex-col', 'px-3');
    // No gap between the groups: the root carries no gap.
    expect(screen.getByRole('navigation').className).not.toMatch(/\bgap-/);
  });

  it('collapsed rail: 72px, items are 40px icon buttons with an accessible name and a tooltip', async () => {
    render(
      <Sidebar.Root collapsed>
        <Sidebar.Footer>
          <Sidebar.Item href="#" icon={<svg />}>Trash</Sidebar.Item>
        </Sidebar.Footer>
      </Sidebar.Root>,
    );
    expect(screen.getByRole('navigation')).toHaveClass('w-[4.5rem]');
    const trash = screen.getByRole('link', { name: 'Trash' });
    expect(trash).toHaveClass('group-data-[collapsed=true]/sidebar:size-10', 'group-data-[collapsed=true]/sidebar:justify-center');
    await waitFor(() => expect(screen.getByRole('link', { name: 'Trash' })).not.toHaveAttribute('title'));
    act(() => screen.getByRole('link', { name: 'Trash' }).focus());
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Trash');
  });

  it('the new look has no axe violations', async () => {
    const { container } = render(
      <Sidebar.Root>
        <Sidebar.Top>
          <button type="button">Create</button>
        </Sidebar.Top>
        <Sidebar.Search />
        <Sidebar.Group label="Workspace" collapsible>
          <Sidebar.Item href="#" active icon={<svg />}>Inbox</Sidebar.Item>
          <Sidebar.Item href="#" level="sub">Unread</Sidebar.Item>
        </Sidebar.Group>
        <Sidebar.Footer>
          <Sidebar.Item href="#">Trash</Sidebar.Item>
        </Sidebar.Footer>
      </Sidebar.Root>,
    );
    const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
    expect(violations).toEqual([]);
  });
});
