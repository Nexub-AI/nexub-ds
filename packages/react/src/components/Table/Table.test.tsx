import { render as renderState, screen as stateScreen } from '@testing-library/react';
import { ErrorState } from '../ErrorState/ErrorState.js';
import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { Table } from './Table.js';

describe('Table', () => {
  const BasicTable = () => (
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.Head>Name</Table.Head>
          <Table.Head>Status</Table.Head>
          <Table.Head>Role</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Alice</Table.Cell>
          <Table.Cell>Active</Table.Cell>
          <Table.Cell>Admin</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Bob</Table.Cell>
          <Table.Cell>Inactive</Table.Cell>
          <Table.Cell>Member</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>
  );

  it('renders a table element', () => {
    render(<BasicTable />);
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('renders column headers', () => {
    render(<BasicTable />);
    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Status' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Role' })).toBeInTheDocument();
  });

  it('renders rows and cells', () => {
    render(<BasicTable />);
    expect(screen.getByRole('cell', { name: 'Alice' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Bob' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Active' })).toBeInTheDocument();
    expect(screen.getAllByRole('row')).toHaveLength(3); // 1 header + 2 body
  });

  it('forwards className to Root table element', () => {
    render(<Table.Root className="custom-table" />);
    expect(screen.getByRole('table')).toHaveClass('custom-table');
  });

  it('forwards ref to table element', () => {
    const ref = React.createRef<HTMLTableElement>();
    render(<Table.Root ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLTableElement);
  });

  it('renders caption when provided', () => {
    render(
      <Table.Root>
        <Table.Caption>User list</Table.Caption>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Alice</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );
    expect(screen.getByText('User list')).toBeInTheDocument();
  });

  it('renders footer', () => {
    render(
      <Table.Root>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Alice</Table.Cell>
          </Table.Row>
        </Table.Body>
        <Table.Footer>
          <Table.Row>
            <Table.Cell>Total: 1</Table.Cell>
          </Table.Row>
        </Table.Footer>
      </Table.Root>,
    );
    expect(screen.getByText('Total: 1')).toBeInTheDocument();
  });

  describe('overflow', () => {
    const proto = Element.prototype;
    const sw = Object.getOwnPropertyDescriptor(proto, 'scrollWidth')!;
    const cw = Object.getOwnPropertyDescriptor(proto, 'clientWidth')!;
    afterEach(() => {
      Object.defineProperty(proto, 'scrollWidth', sw);
      Object.defineProperty(proto, 'clientWidth', cw);
    });
    const overflow = () => {
      Object.defineProperty(proto, 'scrollWidth', { configurable: true, get: () => 800 });
      Object.defineProperty(proto, 'clientWidth', { configurable: true, get: () => 300 });
    };
    const Wide = (props: React.ComponentProps<typeof Table.Root>) => (
      <Table.Root {...props}>
        <Table.Caption>Invoices</Table.Caption>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Alice</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    );

    it('is not a tab stop when it fits', () => {
      const { container } = render(<Wide />);
      expect(container.firstElementChild).not.toHaveAttribute('tabindex');
      expect(screen.queryByRole('region')).toBeNull();
    });

    it('becomes a focusable region named by the caption when it overflows', () => {
      overflow();
      render(<Wide />);
      const region = screen.getByRole('region', { name: 'Invoices' });
      expect(region).toHaveAttribute('tabindex', '0');
    });

    it('becomes a focusable region when it only overflows vertically (maxHeight)', () => {
      const sh = Object.getOwnPropertyDescriptor(proto, 'scrollHeight')!;
      const ch = Object.getOwnPropertyDescriptor(proto, 'clientHeight')!;
      Object.defineProperty(proto, 'scrollHeight', { configurable: true, get: () => 900 });
      Object.defineProperty(proto, 'clientHeight', { configurable: true, get: () => 320 });
      try {
        render(<Wide />);
        expect(screen.getByRole('region', { name: 'Invoices' })).toHaveAttribute('tabindex', '0');
      } finally {
        Object.defineProperty(proto, 'scrollHeight', sh);
        Object.defineProperty(proto, 'clientHeight', ch);
      }
    });

    it('prefers scrollLabel for the region name', () => {
      overflow();
      render(<Wide scrollLabel="Invoice table" />);
      expect(screen.getByRole('region', { name: 'Invoice table' })).toBeInTheDocument();
    });
  });
});

describe('Table.Body 10.5: data states', () => {
  const table = (body: React.ReactNode) => <Table.Root aria-label="Users">{body}</Table.Root>;

  it('without `columns` an empty body stays empty', () => {
    const { container } = renderState(table(<Table.Body />));
    expect(container.querySelector('tbody')!.children).toHaveLength(0);
  });

  it('loading shows skeleton rows, sets aria-busy and hides the rows', () => {
    const { container } = renderState(
      table(
        <Table.Body columns={3} loadingRows={2} loading>
          <Table.Row><Table.Cell>Ada</Table.Cell></Table.Row>
        </Table.Body>,
      ),
    );
    expect(container.querySelector('tbody')!.getAttribute('aria-busy')).toBe('true');
    expect(container.querySelectorAll('tr[data-loading]')).toHaveLength(2);
    expect(container.querySelectorAll('tr[data-loading] td')).toHaveLength(6);
    expect(stateScreen.queryByText('Ada')).toBeNull();
  });

  it('empty shows the default or emptyState in a full-width row; errorState wins', () => {
    const { rerender } = renderState(table(<Table.Body columns={3} />));
    expect(stateScreen.getByText('No results found.').closest('td')!.getAttribute('colspan')).toBe('3');
    rerender(table(<Table.Body columns={3} emptyState="No users" />));
    expect(stateScreen.getByText('No users')).toBeTruthy();
    rerender(table(<Table.Body columns={3} loading emptyState="No users" errorState={<ErrorState title="Failed" />} />));
    expect(stateScreen.getByRole('heading', { name: 'Failed' }).closest('td')!.getAttribute('colspan')).toBe('3');
    expect(stateScreen.queryByText('No users')).toBeNull();
    expect(stateScreen.getByRole('table').querySelector('tbody')!.hasAttribute('aria-busy')).toBe(false);
  });
});

describe('Table.Root 10.7: stickyHeader, density, striped', () => {
  const rows = (
    <>
      <Table.Header>
        <Table.Row>
          <Table.Head>Name</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Alice</Table.Cell>
        </Table.Row>
      </Table.Body>
    </>
  );

  it('unset: no new classes, attributes or max height', () => {
    render(<Table.Root>{rows}</Table.Root>);
    const table = screen.getByRole('table');
    expect(table.className).toBe('w-full caption-bottom text-body-sm tabular-nums');
    expect(table).not.toHaveAttribute('data-striped');
    expect(table).not.toHaveAttribute('data-sticky-header');
    expect(table.parentElement!.style.maxHeight).toBe('');
  });

  it('stickyHeader sticks the header cells on an opaque background; maxHeight caps the scroll container', () => {
    const { rerender } = render(<Table.Root stickyHeader maxHeight={200}>{rows}</Table.Root>);
    const table = screen.getByRole('table');
    expect(table).toHaveAttribute('data-sticky-header');
    expect(table.className).toContain('[&_thead_th]:sticky');
    expect(table.className).toContain('[&_thead_th]:bg-[var(--table-head-bg,var(--color-surface))]');
    expect(table.parentElement!.style.maxHeight).toBe('200px');
    rerender(<Table.Root stickyHeader maxHeight="50vh">{rows}</Table.Root>);
    expect(table.parentElement!.style.maxHeight).toBe('50vh');
    rerender(<Table.Root stickyHeader>{rows}</Table.Root>);
    expect(table.parentElement!.style.maxHeight).toBe('');
  });

  it('density scopes the table variables; striped tints even body rows below hover and selected', () => {
    render(<Table.Root density="compact" striped>{rows}</Table.Root>);
    const table = screen.getByRole('table');
    expect(table.className).toContain('[--table-cell-p:0.5rem] [--table-cell-py:0.5rem] [--table-cell-px:0.5rem]');
    expect(table).toHaveAttribute('data-striped');
    // :where() keeps the stripe weaker than Row's hover and selected classes.
    expect(table.className).toContain('[&_:where(tbody>tr:nth-child(even))]:bg-');
  });
});

describe('Table 13.2: calm defaults and bleed', () => {
  const rows = (
    <>
      <Table.Header>
        <Table.Row>
          <Table.Head>Name</Table.Head>
          <Table.Head>Role</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Alice</Table.Cell>
          <Table.Cell>Admin</Table.Cell>
        </Table.Row>
      </Table.Body>
    </>
  );

  it('cells are 10px by 12px, headers 12px/600 muted with 6px vertical padding, body rows hover', () => {
    render(<Table.Root>{rows}</Table.Root>);
    expect(screen.getByRole('cell', { name: 'Alice' })).toHaveClass(
      'py-[var(--table-cell-py,var(--table-cell-p,0.625rem))]',
      'px-[var(--table-cell-px,var(--table-cell-p,0.75rem))]',
    );
    expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveClass(
      'py-1.5',
      'text-label-sm',
      'font-semibold',
      'text-[var(--table-head-fg,var(--color-on-surface-muted))]',
    );
    expect(screen.getByRole('cell', { name: 'Alice' }).parentElement).toHaveClass(
      'hover:bg-[var(--row-hover,var(--color-surface-container-low))]',
    );
    expect(screen.getByRole('table').querySelector('thead')).toHaveClass('[&_tr:hover]:bg-transparent');
  });

  it('bleed pads the first and last cell of every row by 32px', () => {
    const { rerender } = render(<Table.Root>{rows}</Table.Root>);
    const table = screen.getByRole('table');
    expect(table).not.toHaveAttribute('data-bleed');
    expect(table.className).not.toContain('ps-8');
    rerender(<Table.Root bleed>{rows}</Table.Root>);
    expect(table).toHaveAttribute('data-bleed');
    expect(table).toHaveClass('[&_tr>:first-child]:ps-8', '[&_tr>:last-child]:pe-8');
    // The selectors land on the first and last cell of header and body rows.
    for (const tr of table.querySelectorAll('tr')) {
      expect(tr.firstElementChild!.matches('tr>:first-child')).toBe(true);
      expect(tr.lastElementChild!.matches('tr>:last-child')).toBe(true);
    }
  });
});
