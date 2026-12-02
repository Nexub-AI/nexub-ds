import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { MoreHorizontal, Monitor, Moon, Sun } from '@nexub/icons';
import { IconButton } from '../IconButton/index.js';
import { Table } from '../Table/index.js';
import { DropdownMenu } from './DropdownMenu.js';

const meta: Meta = {
  title: 'Navigation/DropdownMenu',
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button>Open Menu</button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content>
          <DropdownMenu.Label>My account</DropdownMenu.Label>
          <DropdownMenu.Item>Profile</DropdownMenu.Item>
          <DropdownMenu.Item>Billing</DropdownMenu.Item>
          <DropdownMenu.Item>Settings</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item>Team</DropdownMenu.Item>
          <DropdownMenu.Item disabled>Invite users (unavailable)</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item>Log out</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  ),
};

/** 10.6: a bottom sheet below the md breakpoint, the usual menu above. */
export const SheetAuto: Story = {
  render: () => (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button>Account</button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content sheet="auto">
          <DropdownMenu.Item>Profile</DropdownMenu.Item>
          <DropdownMenu.Item>Settings</DropdownMenu.Item>
          <DropdownMenu.Item>Log out</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  ),
};

/** 12.2: `indicator="end"`: an icon at the start of each label, the tick at the inline end. */
export const ThemeMenu: Story = {
  render: function ThemeMenuStory() {
    const [theme, setTheme] = React.useState('system');
    return (
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button>Theme</button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content>
            <DropdownMenu.RadioGroup value={theme} onValueChange={setTheme}>
              <DropdownMenu.RadioItem value="light" indicator="end">
                <Sun size="sm" /> Light
              </DropdownMenu.RadioItem>
              <DropdownMenu.RadioItem value="dark" indicator="end">
                <Moon size="sm" /> Dark
              </DropdownMenu.RadioItem>
              <DropdownMenu.RadioItem value="system" indicator="end">
                <Monitor size="sm" /> System
              </DropdownMenu.RadioItem>
            </DropdownMenu.RadioGroup>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    );
  },
};

/** 12.9: `Content` portals by default, so a row menu inside a table's horizontal scroll box
 *  is drawn above the page instead of being clipped by the box and drawn over the rows.
 *  Pass `portal={false}` for the old in-place rendering. */
export const InScrollingTable: Story = {
  render: () => (
    <div className="max-w-sm">
      <Table.Root scrollLabel="Members">
        <Table.Header>
          <Table.Row>
            <Table.Head>Name</Table.Head>
            <Table.Head>Email</Table.Head>
            <Table.Head>Role</Table.Head>
            <Table.Head><span className="sr-only">Actions</span></Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {['Ada Lovelace', 'Alan Turing'].map((name, i) => (
            <Table.Row key={name}>
              <Table.Cell>{name}</Table.Cell>
              <Table.Cell>{name.split(' ')[0]!.toLowerCase()}@example.com</Table.Cell>
              <Table.Cell>Admin</Table.Cell>
              <Table.Cell>
                <DropdownMenu.Root defaultOpen={i === 1} modal={false}>
                  <DropdownMenu.Trigger asChild>
                    <IconButton label={`Actions for ${name}`} size="sm">
                      <MoreHorizontal size="sm" />
                    </IconButton>
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Content align="end" sheet={false}>
                    <DropdownMenu.Item>Edit</DropdownMenu.Item>
                    <DropdownMenu.Item>Reset password</DropdownMenu.Item>
                    <DropdownMenu.Separator />
                    <DropdownMenu.Item>Remove</DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Root>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </div>
  ),
};
