'use client'; // docs preview: server pages import every example

import * as React from 'react';
import { Button, DetailPanel, useDetailPanelMode } from '@nexub/react';

const tickets = ['Login loop on Android', 'Refund not received', 'Invoice address wrong'];

export default function Example() {
  const mode = useDetailPanelMode();
  const [selected, setSelected] = React.useState<number | null>(null);
  const close = () => setSelected(null);

  // Below 1024px there is no side panel: show the detail as its own page.
  if (mode === 'page' && selected != null) {
    return (
      <section className="flex flex-col gap-3">
        <Button variant="text" onClick={close} className="self-start">Back to tickets</Button>
        <h2 className="text-title-lg font-semibold">{tickets[selected]}</h2>
        <p className="text-body-md text-on-surface-variant">The full ticket, as a page.</p>
      </section>
    );
  }

  return (
    <DetailPanel
      open={selected != null}
      onClose={close}
      panelKey={selected ?? undefined}
      title={selected != null ? tickets[selected] : null}
      panel={<p className="text-body-md text-on-surface-variant">The ticket, beside the list.</p>}
    >
      <div className="flex flex-col gap-1">
        {tickets.map((t, i) => (
          <Button key={t} variant="text" onClick={() => setSelected(i)} className="justify-start">
            {t}
          </Button>
        ))}
      </div>
    </DetailPanel>
  );
}
