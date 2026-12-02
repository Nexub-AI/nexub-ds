'use client'; // docs preview: server pages import every example

import { DropdownMenu, IconButton, Table } from '@nexub/react';
import { MoreHorizontal } from '@nexub/icons';

const members = [
  { name: 'Ada Lovelace', email: 'ada@example.com', role: 'Owner' },
  { name: 'Alan Turing', email: 'alan@example.com', role: 'Admin' },
];

export default function Example() {
  return (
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
          {members.map((m) => (
            <Table.Row key={m.email}>
              <Table.Cell>{m.name}</Table.Cell>
              <Table.Cell>{m.email}</Table.Cell>
              <Table.Cell>{m.role}</Table.Cell>
              <Table.Cell>
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger asChild>
                    <IconButton size="sm" label={`Actions for ${m.name}`}><MoreHorizontal size="sm" /></IconButton>
                  </DropdownMenu.Trigger>
                  {/* Portals by default (12.9): the table's scroll box does not clip it. */}
                  <DropdownMenu.Content align="end">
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
  );
}
