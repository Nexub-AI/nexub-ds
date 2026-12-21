import * as React from 'react';
import type { Meta } from '@storybook/react';
import {
  Apps,
  Clock,
  FileText,
  Folder,
  Home,
  Inbox,
  Menu,
  Plus,
  Settings,
  Star,
  Trash2,
  Upload,
  Users,
} from '@nexub/icons';
import { AppShell } from '../components/AppShell/AppShell.js';
import { Avatar } from '../components/Avatar/Avatar.js';
import { AvatarGroup } from '../components/AvatarGroup/AvatarGroup.js';
import { Badge } from '../components/Badge/Badge.js';
import { Button } from '../components/Button/Button.js';
import { Card } from '../components/Card/Card.js';
import { FilterChip } from '../components/FilterChip/FilterChip.js';
import { Heading } from '../components/Heading/Heading.js';
import { Input } from '../components/Input/Input.js';
import { PageHeader } from '../components/PageHeader/PageHeader.js';
import { SegmentedControl } from '../components/SegmentedControl/SegmentedControl.js';
import { Sidebar } from '../components/Sidebar/Sidebar.js';
import { Table } from '../components/Table/Table.js';
import { Tabs } from '../components/Tabs/Tabs.js';

// 13.2 "Calm polish": one realistic page built only from @nexub/react defaults,
// the review and visual-regression surface for the 13.2 component changes.
const meta: Meta = { title: 'Foundations/Calm polish', parameters: { layout: 'fullscreen' } };
export default meta;

type Status = { label: string; tone: 'success' | 'warning' | 'info' | 'neutral' };

const DOCS: {
  name: string;
  kind: 'doc' | 'folder';
  owner: string[];
  status: Status;
  updated: string;
}[] = [
  {
    name: 'Q1 planning notes',
    kind: 'doc',
    owner: ['Asha Rao', 'Ben Ito'],
    status: { label: 'Published', tone: 'success' },
    updated: '2 h ago',
  },
  {
    name: 'Brand refresh',
    kind: 'folder',
    owner: ['Chen Wu'],
    status: { label: 'In review', tone: 'warning' },
    updated: 'Yesterday',
  },
  {
    name: 'Onboarding flow',
    kind: 'doc',
    owner: ['Dana Lee', 'Eli Park', 'Fay Ng'],
    status: { label: 'New', tone: 'info' },
    updated: 'Mon',
  },
  {
    name: 'Archive 2025',
    kind: 'folder',
    owner: ['Gus Tan'],
    status: { label: 'Draft', tone: 'neutral' },
    updated: '12 Dec',
  },
];

// IconTile is planned for 13.3 (RFC); until then the story draws the same neutral square with tokens.
const Tile = ({ children }: { children: React.ReactNode }) => (
  <span
    aria-hidden="true"
    className="inline-flex size-[2.125rem] shrink-0 items-center justify-center rounded-[0.625rem] bg-[var(--color-surface-container)] text-[var(--color-on-surface-variant)] [&_svg]:size-[1.125rem]"
  >
    {children}
  </span>
);

/** The whole frame: Sidebar (Create, Search, groups, pinned footer) and one page panel. */
export const Page = () => (
  <AppShell.Root className="h-[100dvh] bg-[var(--color-ground)]">
    <AppShell.Body>
      <AppShell.Sidebar>
        <Sidebar.Root style={{ height: '100%' }}>
          <Sidebar.Top>
            <Button size="lg" leadingIcon={<Plus aria-hidden="true" />}>
              Create
            </Button>
          </Sidebar.Top>
          <Sidebar.Search />
          <Sidebar.Group label="Workspace" collapsible>
            <Sidebar.Item href="#" icon={<Home />}>
              Home
            </Sidebar.Item>
            <Sidebar.Item href="#" icon={<Inbox />}>
              Inbox
            </Sidebar.Item>
            <Sidebar.Item href="#" active icon={<FileText />}>
              Docs
            </Sidebar.Item>
            <Sidebar.Item href="#" level="sub">
              Shared with me
            </Sidebar.Item>
            <Sidebar.Item href="#" level="sub">
              Starred
            </Sidebar.Item>
          </Sidebar.Group>
          <Sidebar.Group label="Projects" collapsible>
            <Sidebar.Item href="#" icon={<Folder />}>
              Mind
            </Sidebar.Item>
            <Sidebar.Item href="#" icon={<Users />}>
              Team
            </Sidebar.Item>
          </Sidebar.Group>
          <Sidebar.Footer>
            <Sidebar.Item href="#" icon={<Trash2 />}>
              Trash
            </Sidebar.Item>
            <Sidebar.Item href="#" icon={<Settings />}>
              Settings
            </Sidebar.Item>
          </Sidebar.Footer>
        </Sidebar.Root>
      </AppShell.Sidebar>

      <AppShell.Main className="min-w-0">
        <AppShell.Content
          header={
            <PageHeader
              title="Docs"
              description="Everything your team writes, in one place."
              actions={
                <>
                  <Button variant="tonal" leadingIcon={<Upload aria-hidden="true" />}>
                    Import
                  </Button>
                  <Button leadingIcon={<Plus aria-hidden="true" />}>New doc</Button>
                </>
              }
              toolbar={
                <>
                  <Input aria-label="Search docs" placeholder="Search docs" className="w-64" />
                  <FilterChip selected>All</FilterChip>
                  <FilterChip>Mine</FilterChip>
                  <FilterChip>Shared</FilterChip>
                  <span className="ms-auto">
                    <SegmentedControl.Root defaultValue="list" aria-label="View">
                      <SegmentedControl.Item
                        value="list"
                        icon={<Menu size={16} />}
                        aria-label="List"
                      />
                      <SegmentedControl.Item
                        value="grid"
                        icon={<Apps size={16} />}
                        aria-label="Grid"
                      />
                    </SegmentedControl.Root>
                  </span>
                </>
              }
            />
          }
        >
          <Tabs.Root defaultValue="all">
            <Tabs.List aria-label="Docs">
              <Tabs.Trigger value="all" count={DOCS.length}>
                All
              </Tabs.Trigger>
              <Tabs.Trigger value="recent" count={2}>
                Recent
              </Tabs.Trigger>
              <Tabs.Trigger value="starred">Starred</Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="all">
              <AppShell.Bleed>
                <Table.Root bleed>
                  <Table.Header>
                    <Table.Row>
                      <Table.Head>Name</Table.Head>
                      <Table.Head>Owner</Table.Head>
                      <Table.Head>Status</Table.Head>
                      <Table.Head className="text-end">Updated</Table.Head>
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    {DOCS.map((d) => (
                      <Table.Row key={d.name}>
                        <Table.Cell>
                          <span className="flex items-center gap-3">
                            <Tile>{d.kind === 'folder' ? <Folder /> : <FileText />}</Tile>
                            <span className="font-medium text-[var(--color-on-surface)]">
                              {d.name}
                            </span>
                          </span>
                        </Table.Cell>
                        <Table.Cell>
                          <AvatarGroup size="xs">
                            {d.owner.map((o) => (
                              <Avatar key={o} name={o} tone="neutral" />
                            ))}
                          </AvatarGroup>
                        </Table.Cell>
                        <Table.Cell>
                          <Badge size="sm" variant="soft" tone={d.status.tone} dot>
                            {d.status.label}
                          </Badge>
                        </Table.Cell>
                        <Table.Cell className="text-end text-[var(--color-on-surface-variant)]">
                          {d.updated}
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Root>
              </AppShell.Bleed>
            </Tabs.Content>
          </Tabs.Root>

          <section className="flex flex-col gap-3">
            <Heading level={2} size="section">
              Pinned
            </Heading>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-4">
              {[
                { icon: <Star />, title: 'Roadmap 2027', meta: 'Edited 2 h ago' },
                { icon: <Clock />, title: 'Weekly sync', meta: 'Edited yesterday' },
                { icon: <Folder />, title: 'Design reviews', meta: '14 docs' },
              ].map((c) => (
                <Card key={c.title} variant="surface" className="flex flex-col gap-3 p-5">
                  <Tile>{c.icon}</Tile>
                  <div>
                    <p className="text-label-lg font-semibold text-[var(--color-on-surface)]">
                      {c.title}
                    </p>
                    <p className="text-body-sm text-[var(--color-on-surface-muted)]">{c.meta}</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </AppShell.Content>
      </AppShell.Main>
    </AppShell.Body>
  </AppShell.Root>
);
