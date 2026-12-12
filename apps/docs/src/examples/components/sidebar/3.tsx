'use client'; // docs preview: server pages import every example

import { Sidebar } from '@nexub/react';
import { BarChart3, Home, Package, Settings } from '@nexub/icons';

export default function Example() {
  return (
    <div className="flex h-90 items-start">
      <Sidebar.Root aria-label="Commerce" className="rounded-shape-container">
        <Sidebar.Group label="Sell" collapsible>
          <Sidebar.Item href="#" icon={<Home size="sm" />}>Home</Sidebar.Item>
          <Sidebar.Item href="#" icon={<Package size="sm" />} active>Orders</Sidebar.Item>
          <Sidebar.Item href="#" level="sub" active>Open</Sidebar.Item>
          <Sidebar.Item href="#" level="sub">Returns</Sidebar.Item>
          <Sidebar.Item href="#" level="sub">Drafts</Sidebar.Item>
        </Sidebar.Group>
        <Sidebar.Group label="Admin" collapsible defaultOpen={false}>
          <Sidebar.Item href="#" icon={<BarChart3 size="sm" />}>Reports</Sidebar.Item>
          <Sidebar.Item href="#" icon={<Settings size="sm" />}>Settings</Sidebar.Item>
        </Sidebar.Group>
      </Sidebar.Root>
    </div>
  );
}
