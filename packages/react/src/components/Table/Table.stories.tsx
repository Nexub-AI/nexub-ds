import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Table } from './Table.js';
import { ErrorState } from '../ErrorState/ErrorState.js';

const meta: Meta = {
  title: 'Components/Table',
  parameters: { layout: 'padded' },
};

export default meta;

const users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Member', status: 'Inactive' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Editor', status: 'Active' },
];

export const Default: StoryObj = {
  render: () => (
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.Head>Name</Table.Head>
          <Table.Head>Email</Table.Head>
          <Table.Head>Role</Table.Head>
          <Table.Head>Status</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {users.map((user) => (
          <Table.Row key={user.id}>
            <Table.Cell>{user.name}</Table.Cell>
            <Table.Cell>{user.email}</Table.Cell>
            <Table.Cell>{user.role}</Table.Cell>
            <Table.Cell>{user.status}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  ),
};

export const WithCaption: StoryObj = {
  render: () => (
    <Table.Root>
      <Table.Caption>A list of registered users.</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>Name</Table.Head>
          <Table.Head>Role</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {users.map((user) => (
          <Table.Row key={user.id}>
            <Table.Cell>{user.name}</Table.Cell>
            <Table.Cell>{user.role}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  ),
};

export const WithFooter: StoryObj = {
  render: () => (
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.Head>Name</Table.Head>
          <Table.Head>Role</Table.Head>
          <Table.Head>Status</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {users.map((user) => (
          <Table.Row key={user.id}>
            <Table.Cell>{user.name}</Table.Cell>
            <Table.Cell>{user.role}</Table.Cell>
            <Table.Cell>{user.status}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.Cell colSpan={2}>Total users</Table.Cell>
          <Table.Cell>{users.length}</Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table.Root>
  ),
};

const stateHead = (
  <Table.Header>
    <Table.Row>
      <Table.Head>Name</Table.Head>
      <Table.Head>Role</Table.Head>
    </Table.Row>
  </Table.Header>
);

/** `columns` on the body turns the states on: each one spans the table. */
export const DataStates: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-8">
      <Table.Root aria-label="Users, loading">
        {stateHead}
        <Table.Body columns={2} loadingRows={3} loading />
      </Table.Root>
      <Table.Root aria-label="Users, empty">
        {stateHead}
        <Table.Body columns={2} />
      </Table.Root>
      <Table.Root aria-label="Users, failed">
        {stateHead}
        <Table.Body columns={2} errorState={<ErrorState className="py-4" title="Could not load users" onRetry={() => {}} />} />
      </Table.Root>
    </div>
  ),
};

const people = Array.from({ length: 12 }, (_, i) => ({ name: `Person ${i + 1}`, role: i % 3 === 0 ? 'Admin' : 'Member' }));

/** 10.7: a sticky header inside a capped height, compact density for this table only, and zebra rows. */
export const Options: StoryObj = {
  render: () => (
    <Table.Root aria-label="People" stickyHeader maxHeight={240} density="compact" striped>
      <Table.Header>
        <Table.Row>
          <Table.Head>Name</Table.Head>
          <Table.Head>Role</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {people.map((p, i) => (
          <Table.Row key={p.name} data-state={i === 2 ? 'selected' : undefined}>
            <Table.Cell>{p.name}</Table.Cell>
            <Table.Cell>{p.role}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  ),
};

const invoices = [
  { id: 'INV-1042', client: 'Acme Pte Ltd', note: 'Quarterly retainer', due: '12 Jan', amount: 'S$4,200.00' },
  { id: 'INV-1043', client: 'Bluebird Studio', note: 'Brand refresh, phase 2', due: '19 Jan', amount: 'S$12,850.00' },
  { id: 'INV-1044', client: 'Harbour Foods', note: 'Menu photography', due: '26 Jan', amount: 'S$1,980.00' },
];

/** 13.2: two-line rows at the calm padding (10px by 12px); hover a row to see its tint. */
export const TwoLineRows: StoryObj = {
  render: () => (
    <Table.Root aria-label="Invoices">
      <Table.Header>
        <Table.Row>
          <Table.Head>Client</Table.Head>
          <Table.Head>Due</Table.Head>
          <Table.Head className="text-end">Amount</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {invoices.map((inv) => (
          <Table.Row key={inv.id}>
            <Table.Cell>
              <div className="text-[var(--color-on-surface)]">{inv.client}</div>
              <div className="text-label-sm text-[var(--color-on-surface-muted)]">
                {inv.id} · {inv.note}
              </div>
            </Table.Cell>
            <Table.Cell>{inv.due}</Table.Cell>
            <Table.Cell className="text-end">{inv.amount}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  ),
};

/** 13.2: `bleed` gives the outer columns 32px, so the table sits flush in a panel padded 32px. */
export const Bleed: StoryObj = {
  render: () => (
    <section className="overflow-hidden rounded-shape-container border border-[var(--color-outline-variant)] bg-[var(--color-card)]">
      <header className="px-8 pt-6 pb-4">
        <h3 className="text-title-md text-[var(--color-on-surface)]">Invoices</h3>
        <p className="text-body-sm text-[var(--color-on-surface-muted)]">The first and last columns line up with this text.</p>
      </header>
      <Table.Root aria-label="Invoices" bleed>
        <Table.Header>
          <Table.Row>
            <Table.Head>Client</Table.Head>
            <Table.Head>Due</Table.Head>
            <Table.Head className="text-end">Amount</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {invoices.map((inv) => (
            <Table.Row key={inv.id}>
              <Table.Cell>
                <div className="text-[var(--color-on-surface)]">{inv.client}</div>
                <div className="text-label-sm text-[var(--color-on-surface-muted)]">{inv.note}</div>
              </Table.Cell>
              <Table.Cell>{inv.due}</Table.Cell>
              <Table.Cell className="text-end">{inv.amount}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </section>
  ),
};
