# Event Calendar

A month or week grid of events. Display only: your app owns the events and what a click does.

- Package: `@nexub/react` · Category: Data Display · Status: stable
- Import: `import { EventCalendar } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/event-calendar

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `events` (required) | `CalendarEvent[]` |  | `{ id, title, start, end?, allDay?, tone?, color? }`. Events spanning days show on each day; `tone` is primary, success, warning, error or info. 12.2: `color` takes any brand colour (hex, rgb(), hsl(), oklab(), oklch()) and wins over `tone`: the container is mixed from it into the surface and the text picked for 4.5:1 contrast, in light and dark. A colour that can’t be read keeps the tone and warns in development. |
| `date / defaultDate / onDateChange` | `Date` |  | Any day in the shown month or week; Today and the arrows change it. |
| `view / defaultView / onViewChange` | `'month' \| 'week'` | `'month'` | Week shows every event; month shows `maxEventsPerDay` then "N more". |
| `onEventClick` | `(event) => void` |  | Makes events buttons. |
| `onDayClick` | `(date) => void` |  | Makes day numbers and "N more" buttons, for example to open the day. |
| `maxEventsPerDay` | `number` | `3` | Month view only. |
| `weekStartsOn` | `0–6` |  | Defaults to the locale’s first day (Monday for en-GB, Sunday for en-US). |
| `onEventMove` | `(event, { start, end }) => void` |  | 11.4. Makes events movable: drag one to another day (month, week) or time (day view, 15-minute steps), or press Alt+Arrow on it, pick with the arrows and press Enter (Escape cancels). The duration is kept. Events with `editable: false` stay put. |
| `renderDayAction` | `(date) => ReactNode` |  | 11.4. A per-day slot, e.g. a small add button: in each day’s header (month, week), above the day view and beside each agenda day. |
| `eventActions` | `(event) => ReactNode` |  | 11.4. Controls for one event, e.g. a menu: beside it in day and agenda views, over its end on hover or focus in month and week cells (always shown on touch screens). |
| `legend` | `{ label, tone, color? }[]` |  | 11.4. A row under the toolbar naming what each tone means (12.2: or each `color`). Colour is never the only signal: titles still say what an event is. |

## Example: Team calendar

```tsx
'use client';

import * as React from 'react';
import { EventCalendar, type CalendarEvent } from '@nexub/react';

const today = new Date();
const on = (day: number, hour?: number) => new Date(today.getFullYear(), today.getMonth(), day, hour ?? 0);

const events: CalendarEvent[] = [
  { id: '1', title: 'Design review', start: on(3, 10) },
  { id: '2', title: 'Offsite', start: on(11), end: on(12), allDay: true, tone: 'success' },
  { id: '3', title: 'Standup', start: on(16, 9) },
  { id: '4', title: 'Launch', start: on(16, 14), tone: 'warning' },
  { id: '5', title: 'Retro', start: on(16, 16) },
  { id: '6', title: 'Incident review', start: on(16, 17), tone: 'error' },
];

export default function Example() {
  const [picked, setPicked] = React.useState('');
  return (
    <div className="flex w-full flex-col gap-2">
      <EventCalendar
        events={events}
        onEventClick={(e) => setPicked(e.title)}
        onDayClick={(d) => setPicked(d.toDateString())}
      />
      <p aria-live="polite" className="text-body-sm text-on-surface-muted">{picked && `Opened: ${picked}`}</p>
    </div>
  );
}
```

More examples (Day and agenda views, Move, add and act on events, Company colours): https://nexub-ds-docs.pages.dev/components/event-calendar

## Accessibility

- `Alt + Arrow keys`: With `onEventMove`, on an event: starts a move and takes the first step.
- `Arrow keys`: While moving: left and right a day; up and down a week, or 15 minutes in day view.
- `Enter / Escape`: Drops the event there, or cancels the move.
- A table with weekday column headers; today has `aria-current="date"` and each day reads its full date.
- The title is a polite live region, so Today and the arrows announce the new month or week.
- `color` changes only the paint: the event’s accessible name is still its title (and time).
- Movable events describe the keyboard move (Alt+Arrow, then arrows, Enter or Escape); each step and the drop are announced in a polite live region.

Related: [date-picker](date-picker.md), [date-time-picker](date-time-picker.md)
