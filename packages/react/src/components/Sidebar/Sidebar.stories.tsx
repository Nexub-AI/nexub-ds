import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Sidebar } from './Sidebar.js';
import { Badge } from '../Badge/Badge.js';
import { Logo } from '../Logo/Logo.js';
import { Button } from '../Button/Button.js';
import { IconButton } from '../IconButton/IconButton.js';
import { Home, Inbox, Plus, Settings, Trash2 } from '@nexub/icons';

const meta: Meta = {
  title: 'Navigation/Sidebar',
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof meta>;

const DashboardIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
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

const UsersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

/**
 * 13.2 Calm polish: a Create action in the top slot, `Sidebar.Search`, a collapsible group with
 * 36px items (the active one a quiet `selected` fill) and sub-items whose text lines up with
 * their parent's label, and Trash / Settings pinned to the bottom in the Footer.
 */
export const Default: Story = {
  render: () => (
    <div style={{ height: '640px', display: 'flex' }}>
      <Sidebar.Root>
        <Sidebar.Top>
          <Button size="lg" leadingIcon={<Plus aria-hidden="true" />}>
            Create
          </Button>
        </Sidebar.Top>
        <Sidebar.Search />
        <Sidebar.Group label="Workspace" collapsible>
          <Sidebar.Item href="#" icon={<Home />}>Home</Sidebar.Item>
          <Sidebar.Item href="#" active icon={<Inbox />}>Inbox</Sidebar.Item>
          <Sidebar.Item href="#" level="sub">Unread</Sidebar.Item>
          <Sidebar.Item href="#" level="sub">Flagged</Sidebar.Item>
          <Sidebar.Item href="#" icon={<BarChartIcon />}>Analytics</Sidebar.Item>
        </Sidebar.Group>
        <Sidebar.Group label="Team" collapsible>
          <Sidebar.Item href="#" icon={<UsersIcon />}>Members</Sidebar.Item>
          <Sidebar.Item href="#" icon={<DashboardIcon />}>Projects</Sidebar.Item>
        </Sidebar.Group>
        <Sidebar.Footer>
          <Sidebar.Item href="#" icon={<Trash2 />}>Trash</Sidebar.Item>
          <Sidebar.Item href="#" icon={<Settings />}>Settings</Sidebar.Item>
        </Sidebar.Footer>
      </Sidebar.Root>
    </div>
  ),
};

/**
 * 13.2: the collapsed icon rail. 72px wide, each item a centred 40px icon button with its label
 * in a tooltip (hover or focus). Search and group labels hide; sub-items hide.
 */
export const CollapsedRail: Story = {
  render: () => (
    <div style={{ height: '520px', display: 'flex' }}>
      <Sidebar.Root collapsed>
        <Sidebar.Top>
          <IconButton variant="solid" size="lg" label="Create" tooltip>
            <Plus aria-hidden="true" />
          </IconButton>
        </Sidebar.Top>
        <Sidebar.Search />
        <Sidebar.Group label="Workspace" collapsible>
          <Sidebar.Item href="#" icon={<Home />}>Home</Sidebar.Item>
          <Sidebar.Item href="#" active icon={<Inbox />}>Inbox</Sidebar.Item>
          <Sidebar.Item href="#" level="sub">Unread</Sidebar.Item>
          <Sidebar.Item href="#" icon={<BarChartIcon />}>Analytics</Sidebar.Item>
          <Sidebar.Item href="#" icon={<UsersIcon />}>Members</Sidebar.Item>
        </Sidebar.Group>
        <Sidebar.Footer>
          <Sidebar.Item href="#" icon={<Trash2 />}>Trash</Sidebar.Item>
          <Sidebar.Item href="#" icon={<Settings />}>Settings</Sidebar.Item>
        </Sidebar.Footer>
      </Sidebar.Root>
    </div>
  ),
};

/** Separated plain (non-collapsible) groups and a version line in the Footer. */
export const PlainGroups: Story = {
  render: () => (
    <div style={{ height: '480px', display: 'flex' }}>
      <Sidebar.Root>
        <Sidebar.Group label="Main">
          <Sidebar.Item href="#" active icon={<DashboardIcon />}>
            Dashboard
          </Sidebar.Item>
          <Sidebar.Item href="#" icon={<BarChartIcon />}>
            Analytics
          </Sidebar.Item>
          <Sidebar.Item href="#" icon={<UsersIcon />}>
            Team
          </Sidebar.Item>
        </Sidebar.Group>

        <Sidebar.Separator />

        <Sidebar.Group label="System">
          <Sidebar.Item href="#" icon={<SettingsIcon />}>
            Settings
          </Sidebar.Item>
        </Sidebar.Group>

        <Sidebar.Footer>
          <span className="text-label-sm text-[var(--color-on-surface-muted)]">Nexub DS v1.0</span>
        </Sidebar.Footer>
      </Sidebar.Root>
    </div>
  ),
};

/** Many items in a short sidebar: they scroll, the footer stays pinned at the bottom. */
export const StickyFooter: Story = {
  render: () => (
    <div className="flex h-[320px]">
      <Sidebar.Root>
        <Sidebar.Group label="Pages">
          {Array.from({ length: 12 }, (_, i) => (
            <Sidebar.Item key={i} href="#" active={i === 0} icon={<DashboardIcon />}>
              Page {i + 1}
            </Sidebar.Item>
          ))}
        </Sidebar.Group>
        <Sidebar.Footer className="text-label-sm text-[var(--color-on-surface-muted)]">v1.2.0 · Updated 21 Oct 2026</Sidebar.Footer>
      </Sidebar.Root>
    </div>
  ),
};

/** Product logo with a status. The status moves under the logo when they don't fit, and a logo wider than the sidebar truncates. */
export const HeaderWithStatus: Story = {
  render: () => (
    <div style={{ height: '320px', display: 'flex', gap: '24px' }}>
      {[240, 200].map((width) => (
        <Sidebar.Root key={width} style={{ width }}>
          <Sidebar.Header status={<Badge variant="soft" tone="success">Live</Badge>}>
            <Logo product="Command Hub" size="sm" />
          </Sidebar.Header>
          <Sidebar.Group>
            <Sidebar.Item href="#" active icon={<DashboardIcon />}>Overview</Sidebar.Item>
            <Sidebar.Item href="#" icon={<SettingsIcon />}>Settings</Sidebar.Item>
          </Sidebar.Group>
        </Sidebar.Root>
      ))}
      <Sidebar.Root collapsed>
        <Sidebar.Header status={<Badge variant="soft" tone="success">Live</Badge>}>
          <Logo variant="icon" product="Command Hub" size="sm" />
        </Sidebar.Header>
        <Sidebar.Group>
          <Sidebar.Item href="#" active icon={<DashboardIcon />}>Overview</Sidebar.Item>
        </Sidebar.Group>
      </Sidebar.Root>
    </div>
  ),
};

/** 10.3: under the vivid expression the active item is tinted and marked by a bar that slides between items. */
export const Vivid: Story = {
  render: () => {
    const Demo = () => {
      const [active, setActive] = React.useState('Dashboard');
      return (
        <div data-expression="vivid" style={{ height: 360, display: 'flex' }}>
          <Sidebar.Root>
            <Sidebar.Group label="Workspace">
              {['Dashboard', 'Analytics', 'Invoices', 'Settings'].map((name) => (
                <Sidebar.Item
                  key={name}
                  href="#"
                  icon={name === 'Analytics' ? <BarChartIcon /> : <DashboardIcon />}
                  active={active === name}
                  onClick={(e) => {
                    e.preventDefault();
                    setActive(name);
                  }}
                >
                  {name}
                </Sidebar.Item>
              ))}
            </Sidebar.Group>
          </Sidebar.Root>
        </div>
      );
    };
    return <Demo />;
  },
};

/**
 * 10.6: `collapseBelow="md"` turns the sidebar into the icon rail below that breakpoint, with
 * no state in the app. Collapsed items show their label in a tooltip on hover and focus.
 */
export const CollapseBelow: Story = {
  render: () => (
    <div style={{ height: '320px', display: 'flex' }}>
      <Sidebar.Root collapseBelow="md">
        <Sidebar.Group>
          <Sidebar.Item href="#" active icon={<DashboardIcon />}>Dashboard</Sidebar.Item>
          <Sidebar.Item href="#" icon={<BarChartIcon />}>Analytics</Sidebar.Item>
          <Sidebar.Item href="#" icon={<UsersIcon />}>Team</Sidebar.Item>
          <Sidebar.Item href="#" icon={<SettingsIcon />}>Settings</Sidebar.Item>
        </Sidebar.Group>
      </Sidebar.Root>
      <p className="min-w-0 flex-1 p-4 text-body-md text-[var(--color-on-surface-variant)]">
        Narrow the window below 768px: the sidebar becomes an icon rail.
      </p>
    </div>
  ),
};

/**
 * 12.2: `collapsible` groups. The label is a button that folds the items away (Enter or Space);
 * `defaultOpen={false}` starts it shut, `open` / `onOpenChange` control it. In the icon rail every
 * group stays open and the toggles are hidden.
 */
export const CollapsibleGroups: Story = {
  render: function CollapsibleGroupsStory() {
    const [rail, setRail] = React.useState(false);
    return (
      <div style={{ height: '480px', display: 'flex' }}>
        <Sidebar.Root collapsed={rail}>
          <Sidebar.Group label="Workspace" collapsible>
            <Sidebar.Item href="#" active icon={<DashboardIcon />}>Dashboard</Sidebar.Item>
            <Sidebar.Item href="#" icon={<BarChartIcon />}>Analytics</Sidebar.Item>
          </Sidebar.Group>
          <Sidebar.Group label="Admin" collapsible defaultOpen={false}>
            <Sidebar.Item href="#" icon={<UsersIcon />}>Team</Sidebar.Item>
            <Sidebar.Item href="#" icon={<SettingsIcon />}>Settings</Sidebar.Item>
          </Sidebar.Group>
        </Sidebar.Root>
        <div className="p-4">
          <button type="button" onClick={() => setRail((r) => !r)}>
            {rail ? 'Expand sidebar' : 'Collapse to icon rail'}
          </button>
        </div>
      </div>
    );
  },
};

/** 13.1: `level="sub"` items sit under a top item; 13.2 lines their text up with its label. */
export const SubItems: Story = {
  render: () => (
    <div style={{ height: '420px', display: 'flex' }}>
      <Sidebar.Root>
        <Sidebar.Group label="Sell" collapsible>
          <Sidebar.Item href="#" icon={<DashboardIcon />}>Home</Sidebar.Item>
          <Sidebar.Item href="#" active icon={<BarChartIcon />}>Orders</Sidebar.Item>
          <Sidebar.Item href="#" level="sub" active>Open</Sidebar.Item>
          <Sidebar.Item href="#" level="sub">Returns</Sidebar.Item>
          <Sidebar.Item href="#" level="sub">Drafts</Sidebar.Item>
        </Sidebar.Group>
        <Sidebar.Group label="Admin" collapsible defaultOpen={false}>
          <Sidebar.Item href="#" icon={<UsersIcon />}>Team</Sidebar.Item>
          <Sidebar.Item href="#" icon={<SettingsIcon />}>Settings</Sidebar.Item>
        </Sidebar.Group>
      </Sidebar.Root>
    </div>
  ),
};
