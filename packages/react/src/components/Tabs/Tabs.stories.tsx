import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Apps, Calendar, Users } from '@nexub/icons';
import { Tabs } from './Tabs.js';

const meta: Meta = {
  title: 'Navigation/Tabs',
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: '480px', maxWidth: '100%' }}>
      <Tabs.Root defaultValue="overview">
        <Tabs.List>
          <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
          <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
          <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="overview">
          <div style={{ padding: '16px 4px', fontSize: '14px', lineHeight: '1.6' }}>
            <p style={{ fontWeight: 600, marginBottom: '4px' }}>Project Overview</p>
            <p style={{ color: 'var(--color-on-surface-muted, #64748b)', margin: 0 }}>
              This is your project dashboard. Track progress, review recent activity, and manage
              your team from this central hub.
            </p>
          </div>
        </Tabs.Content>
        <Tabs.Content value="settings">
          <div style={{ padding: '16px 4px', fontSize: '14px', lineHeight: '1.6' }}>
            <p style={{ fontWeight: 600, marginBottom: '4px' }}>Settings</p>
            <p style={{ color: 'var(--color-on-surface-muted, #64748b)', margin: 0 }}>
              Configure your project name, visibility, integrations, and notification preferences
              here.
            </p>
          </div>
        </Tabs.Content>
        <Tabs.Content value="billing">
          <div style={{ padding: '16px 4px', fontSize: '14px', lineHeight: '1.6' }}>
            <p style={{ fontWeight: 600, marginBottom: '4px' }}>Billing</p>
            <p style={{ color: 'var(--color-on-surface-muted, #64748b)', margin: 0 }}>
              Manage your subscription plan, payment method, and view past invoices on this page.
            </p>
          </div>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  ),
};

/**
 * Panels with their own display classes (`flex`, `md:grid`). Only the active
 * panel shows: inactive ones stay hidden whatever display class they get.
 */
export const ContentWithDisplayClass: Story = {
  render: () => (
    <Tabs.Root defaultValue="list" className="w-[420px] max-w-full">
      <Tabs.List>
        <Tabs.Trigger value="list">List</Tabs.Trigger>
        <Tabs.Trigger value="grid">Grid</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="list" className="flex flex-col gap-2 p-2">
        <span>Flex panel: item one</span>
        <span>Flex panel: item two</span>
      </Tabs.Content>
      <Tabs.Content value="grid" className="flex md:grid md:grid-cols-2 gap-2 p-2">
        <span>Grid panel: A</span>
        <span>Grid panel: B</span>
      </Tabs.Content>
    </Tabs.Root>
  ),
};

export const Pill: Story = {
  render: () => (
    <Tabs.Root defaultValue="day">
      <Tabs.List variant="pill">
        <Tabs.Trigger value="day">Day</Tabs.Trigger>
        <Tabs.Trigger value="week">Week</Tabs.Trigger>
        <Tabs.Trigger value="month">Month</Tabs.Trigger>
      </Tabs.List>
      {['day', 'week', 'month'].map((v) => (
        <Tabs.Content key={v} value={v}>
          {v} view
        </Tabs.Content>
      ))}
    </Tabs.Root>
  ),
};

export const Overflow: Story = {
  render: () => (
    <div style={{ width: '320px', maxWidth: '100%' }}>
      <Tabs.Root defaultValue="t0">
        <Tabs.List>
          {Array.from({ length: 10 }, (_, i) => (
            <Tabs.Trigger key={i} value={`t${i}`}>
              Section {i + 1}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {Array.from({ length: 10 }, (_, i) => (
          <Tabs.Content key={i} value={`t${i}`}>
            Section {i + 1} content
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </div>
  ),
};

/** An icon before the label, in both variants: the trigger spaces them, no className needed. */
export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {(['line', 'pill'] as const).map((variant) => (
        <Tabs.Root key={variant} defaultValue="board">
          <Tabs.List variant={variant} aria-label={`View (${variant})`}>
            <Tabs.Trigger value="board"><Apps size={14} />Board</Tabs.Trigger>
            <Tabs.Trigger value="calendar"><Calendar size={14} />Calendar</Tabs.Trigger>
            <Tabs.Trigger value="team"><Users size={14} />Team</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="board">Board view</Tabs.Content>
          <Tabs.Content value="calendar">Calendar view</Tabs.Content>
          <Tabs.Content value="team">Team view</Tabs.Content>
        </Tabs.Root>
      ))}
    </div>
  ),
};

/** 10.4: the three sizes of the shared control scale (`md` is the default). */
export const ConsistentControls: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Tabs.Root key={size} defaultValue="one">
          <Tabs.List size={size} aria-label={`Size ${size}`}>
            <Tabs.Trigger value="one">One</Tabs.Trigger>
            <Tabs.Trigger value="two">Two</Tabs.Trigger>
            <Tabs.Trigger value="three">Three</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="one">Size {size}</Tabs.Content>
          <Tabs.Content value="two">Two</Tabs.Content>
          <Tabs.Content value="three">Three</Tabs.Content>
        </Tabs.Root>
      ))}
    </div>
  ),
};

/** 13.2: `count` after the label, 12px and muted ("Board 6"). */
export const WithCounts: Story = {
  render: () => (
    <div style={{ width: '480px', maxWidth: '100%' }}>
      <Tabs.Root defaultValue="board">
        <Tabs.List aria-label="Work">
          <Tabs.Trigger value="board" count={6}>Board</Tabs.Trigger>
          <Tabs.Trigger value="backlog" count={24}>Backlog</Tabs.Trigger>
          <Tabs.Trigger value="done" count={128}>Done</Tabs.Trigger>
          <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="board">Board view</Tabs.Content>
        <Tabs.Content value="backlog">Backlog view</Tabs.Content>
        <Tabs.Content value="done">Done view</Tabs.Content>
        <Tabs.Content value="settings">Settings view</Tabs.Content>
      </Tabs.Root>
    </div>
  ),
};
