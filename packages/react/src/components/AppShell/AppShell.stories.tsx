import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { AppShell } from './AppShell.js';
import { Sidebar } from '../Sidebar/Sidebar.js';
import { TopNav } from '../TopNav/TopNav.js';
import { PageHeader } from '../PageHeader/PageHeader.js';
import { Button } from '../Button/Button.js';
import { Input } from '../Input/Input.js';
import { FilterChip } from '../FilterChip/FilterChip.js';
import { Table } from '../Table/Table.js';

const meta: Meta = {
  title: 'Navigation/AppShell',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

const HomeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const BarChartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const SettingsIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

export const Default: Story = {
  render: () => (
    <AppShell.Root style={{ height: '100vh' }}>
      <AppShell.Header>
        <TopNav.Root>
          <TopNav.Logo>
            <span style={{ fontWeight: 700, fontSize: '17px' }}>Nexub</span>
          </TopNav.Logo>
          <TopNav.Actions>
            <button
              style={{
                height: '32px',
                width: '32px',
                borderRadius: '50%',
                background: 'var(--color-surface-container-low, #f4f4f5)',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '13px',
              }}
              aria-label="User menu"
            >
              JD
            </button>
          </TopNav.Actions>
        </TopNav.Root>
      </AppShell.Header>

      <AppShell.Body>
        <AppShell.Sidebar>
          <Sidebar.Root style={{ height: '100%' }}>
            <Sidebar.Group>
              <Sidebar.Item href="#" active icon={<HomeIcon />}>
                Dashboard
              </Sidebar.Item>
              <Sidebar.Item href="#" icon={<BarChartIcon />}>
                Analytics
              </Sidebar.Item>
              <Sidebar.Item href="#" icon={<SettingsIcon />}>
                Settings
              </Sidebar.Item>
            </Sidebar.Group>
          </Sidebar.Root>
        </AppShell.Sidebar>

        <AppShell.Main>
          <h1 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>
            Dashboard
          </h1>
          <p style={{ color: 'var(--color-on-surface-muted)' }}>
            Welcome back! Here is what is happening with your projects today.
          </p>
          <div
            style={{
              marginTop: '24px',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
            }}
          >
            {['Total Revenue', 'Active Users', 'New Signups'].map((title) => (
              <div
                key={title}
                style={{
                  padding: '20px',
                  borderRadius: '12px',
                  border: '1px solid var(--color-outline-variant)',
                  background: 'var(--color-surface)',
                }}
              >
                <p style={{ fontSize: '13px', color: 'var(--color-on-surface-muted)' }}>{title}</p>
                <p style={{ fontSize: '24px', fontWeight: 700, marginTop: '4px' }}>—</p>
              </div>
            ))}
          </div>
        </AppShell.Main>
      </AppShell.Body>
    </AppShell.Root>
  ),
};

/**
 * 10.6: `drawerBelow="md"` on the sidebar slot. Below that breakpoint the sidebar leaves the
 * layout and opens in a drawer from `AppShell.NavTrigger`; choosing a link closes it.
 */
export const MobileDrawer: Story = {
  render: () => (
    <AppShell.Root>
      <AppShell.Header>
        <TopNav.Root>
          <AppShell.NavTrigger label="Open navigation" drawerBelow="md" />
          <TopNav.Logo>
            <span className="text-title-md font-semibold">Nexub</span>
          </TopNav.Logo>
        </TopNav.Root>
      </AppShell.Header>

      <AppShell.Body>
        <AppShell.Sidebar drawerBelow="md" drawerLabel="Navigation">
          <Sidebar.Root style={{ height: '100%' }}>
            <Sidebar.Group>
              <Sidebar.Item href="#" active icon={<HomeIcon />}>Dashboard</Sidebar.Item>
              <Sidebar.Item href="#" icon={<BarChartIcon />}>Analytics</Sidebar.Item>
              <Sidebar.Item href="#" icon={<SettingsIcon />}>Settings</Sidebar.Item>
            </Sidebar.Group>
          </Sidebar.Root>
        </AppShell.Sidebar>

        <AppShell.Main className="min-w-0">
          <h1 className="text-title-lg text-[var(--color-on-surface)]">Dashboard</h1>
          <p className="mt-2 text-body-md text-[var(--color-on-surface-variant)]">
            Below 768px the sidebar moves into a drawer, opened from the menu button in the header.
          </p>
        </AppShell.Main>
      </AppShell.Body>
    </AppShell.Root>
  ),
};

const ORDERS = [
  { id: 'ORD-1042', customer: 'Ada Lovelace', status: 'Paid', total: '€1,240.00' },
  { id: 'ORD-1041', customer: 'Grace Hopper', status: 'Pending', total: '€310.50' },
  { id: 'ORD-1040', customer: 'Alan Turing', status: 'Refunded', total: '€89.00' },
];

/**
 * 13.2: `AppShell.Content`, the page panel. One `--color-card` panel on the `--color-ground` holds the
 * whole page: the header slot (a PageHeader with actions and a toolbar), then sections.
 * `AppShell.Bleed` cancels the panel's 32px side padding, so the table reaches its edges.
 */
export const WithContentPanel: Story = {
  render: () => (
    <AppShell.Root className="bg-[var(--color-ground)]">
      <AppShell.Header>
        <TopNav.Root>
          <TopNav.Logo>
            <span className="text-title-md font-semibold">Nexub</span>
          </TopNav.Logo>
        </TopNav.Root>
      </AppShell.Header>

      <AppShell.Body>
        <AppShell.Sidebar>
          <Sidebar.Root style={{ height: '100%' }}>
            <Sidebar.Group>
              <Sidebar.Item href="#" icon={<HomeIcon />}>Dashboard</Sidebar.Item>
              <Sidebar.Item href="#" active icon={<BarChartIcon />}>Orders</Sidebar.Item>
              <Sidebar.Item href="#" icon={<SettingsIcon />}>Settings</Sidebar.Item>
            </Sidebar.Group>
          </Sidebar.Root>
        </AppShell.Sidebar>

        <AppShell.Main className="min-w-0">
          <AppShell.Content
            header={
              <PageHeader
                title="Orders"
                description="Every order from the last 30 days."
                actions={<Button>New order</Button>}
                toolbar={
                  <>
                    <Input aria-label="Search orders" placeholder="Search orders" className="w-64" />
                    <FilterChip selected>Paid</FilterChip>
                    <FilterChip>Pending</FilterChip>
                    <FilterChip>Refunded</FilterChip>
                  </>
                }
              />
            }
          >
            <AppShell.Bleed>
              <Table.Root bleed>
                <Table.Header>
                  <Table.Row>
                    <Table.Head>Order</Table.Head>
                    <Table.Head>Customer</Table.Head>
                    <Table.Head>Status</Table.Head>
                    <Table.Head className="text-end">Total</Table.Head>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {ORDERS.map((o) => (
                    <Table.Row key={o.id}>
                      <Table.Cell>{o.id}</Table.Cell>
                      <Table.Cell>{o.customer}</Table.Cell>
                      <Table.Cell>{o.status}</Table.Cell>
                      <Table.Cell className="text-end tabular-nums">{o.total}</Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Root>
            </AppShell.Bleed>
          </AppShell.Content>
        </AppShell.Main>
      </AppShell.Body>
    </AppShell.Root>
  ),
};
