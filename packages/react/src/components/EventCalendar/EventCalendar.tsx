'use client';

import * as React from 'react';
import {
  addDays,
  addMinutes,
  addMonths,
  addWeeks,
  differenceInCalendarDays,
  endOfDay,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfDay,
  startOfMonth,
  startOfWeek,
  type Day,
} from 'date-fns';
import { ChevronLeft, ChevronRight } from '@nexub/icons';
import { cn } from '../../utils/cn.js';
import { Button } from '../Button/Button.js';
import { IconButton } from '../IconButton/IconButton.js';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl.js';
import { useControllableState } from '../../hooks/useControllableState.js';
import { useIntlLocale, useLocale, useNexubMessages } from '../NexubProvider/NexubProvider.js';
import { Skeleton } from '../Skeleton/Skeleton.js';
import { dataBusy, dataState, type DataStateProps } from '../../utils/dataState.js';
import { eventColorVars } from './eventColor.js';

export type EventCalendarView = 'month' | 'week' | 'day' | 'agenda';
export type EventTone = 'primary' | 'success' | 'warning' | 'error' | 'info';

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  /** Inclusive end; events spanning days show on each of them. */
  end?: Date;
  /** Hides the start time. In day view the event sits in the strip above the hours. */
  allDay?: boolean;
  /** @default 'primary' */
  tone?: EventTone;
  /**
   * Any brand colour (hex, rgb(), hsl(), oklab(), oklch()), e.g. one per company. The event's container is
   * mixed from it into the surface and its text picked for 4.5:1, in light and dark. Wins over `tone`;
   * a colour that can't be read keeps the tone (with a warning in development).
   */
  color?: string;
  /** `false` keeps it in place when `onEventMove` is set. @default true */
  editable?: boolean;
}

export interface EventCalendarLegendItem {
  label: string;
  tone: EventTone;
  /** Matches events with the same `color`; wins over `tone`. */
  color?: string;
}

export interface EventCalendarProps extends DataStateProps {
  events: CalendarEvent[];
  /**
   * Shown under the grid when no event falls in the visible range (the month, week or
   * day; agenda covers the month). The grid stays, and an empty range is normal, so there is no default.
   */
  emptyState?: React.ReactNode;
  /** Any day inside the shown month or week. */
  date?: Date;
  defaultDate?: Date;
  onDateChange?: (date: Date) => void;
  view?: EventCalendarView;
  defaultView?: EventCalendarView;
  onViewChange?: (view: EventCalendarView) => void;
  /**
   * Views offered in the switcher. `'day'` (an hour grid for one day) and `'agenda'` (the
   * month's events as a list) are opt-in; the current view is always offered. @default ['month', 'week']
   */
  views?: EventCalendarView[];
  /** The current time: marks today and draws the "now" line in day view. Pass a fixed date in tests and screenshots. @default new Date() */
  now?: Date;
  onEventClick?: (event: CalendarEvent) => void;
  /** A day's number, or its "N more" link in month view. */
  onDayClick?: (date: Date) => void;
  /** Events shown per day in month view before "N more". @default 3 */
  maxEventsPerDay?: number;
  /** 0 = Sunday. Defaults to the locale's first day of the week. */
  weekStartsOn?: Day;
  /**
   * Makes events movable: drag one to another day (month, week) or time (day view), or press Alt+Arrow on it,
   * pick with the arrows and press Enter. Called with the new start and end; the duration is kept.
   */
  onEventMove?: (event: CalendarEvent, range: { start: Date; end?: Date }) => void;
  /** A per-day slot, e.g. a small add button: in each day's header (month, week), above the day view and beside each agenda day. */
  renderDayAction?: (date: Date) => React.ReactNode;
  /** Controls for one event, e.g. a menu. Beside it in day and agenda views; on hover or focus in month and week cells. */
  eventActions?: (event: CalendarEvent) => React.ReactNode;
  /** A row under the toolbar naming what each tone means. */
  legend?: EventCalendarLegendItem[];
  className?: string;
}

const tones: Record<EventTone, string> = {
  primary: 'bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)]',
  success: 'bg-[var(--color-success-container)] text-[var(--color-on-success-container)]',
  warning: 'bg-[var(--color-warning-container)] text-[var(--color-on-warning-container)]',
  error: 'bg-[var(--color-error-container)] text-[var(--color-on-error-container)]',
  info: 'bg-[var(--color-info-container)] text-[var(--color-on-info-container)]',
};

// Solid, for the agenda's small marker: the container tones are too faint at that size.
const markers: Record<EventTone, string> = {
  primary: 'bg-[var(--color-primary)]',
  success: 'bg-[var(--color-success)]',
  warning: 'bg-[var(--color-warning)]',
  error: 'bg-[var(--color-error)]',
  info: 'bg-[var(--color-info)]',
};

// `color` events: CSS variables set per element (see eventColor.ts), light-dark() so they follow the theme.
const colorTone = 'bg-[var(--nx-event-bg)] text-[var(--nx-event-fg)]';
const colorMarker = 'bg-[var(--nx-event-dot)]';
const toneOf = (e: { tone?: EventTone; color?: string }) => (e.color && eventColorVars(e.color) ? colorTone : tones[e.tone ?? 'primary']);
const markerOf = (e: { tone?: EventTone; color?: string }) => (e.color && eventColorVars(e.color) ? colorMarker : markers[e.tone ?? 'primary']);
/** CSSOM, not a style attribute (strict CSP); children such as the agenda dot inherit the variables. */
const paint = (color: string | undefined) => (el: HTMLElement | null) => {
  const vars = color && eventColorVars(color);
  if (el && vars) for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
};

/** Keyboard and drag steps in day view (minutes). */
const SNAP = 15;
type Move = { id: string; days: number; mins: number; pointer?: boolean };
const shifted = (e: CalendarEvent, m: Pick<Move, 'days' | 'mins'>) => {
  const by = (d: Date) => addMinutes(addDays(d, m.days), m.mins);
  return { start: by(e.start), end: e.end && by(e.end) };
};
const dayOf = (el: Element | null | undefined) => {
  const v = el?.closest<HTMLElement>('[data-nx-day]')?.dataset.nxDay;
  return v ? new Date(+v.slice(0, 4), +v.slice(5, 7) - 1, +v.slice(8, 10)) : undefined;
};
/** Minutes from midnight under `y` on the day view's hour grid. */
const minuteAt = (grid: HTMLElement, y: number) => {
  const [h0, h1] = grid.dataset.nxHours!.split('-').map(Number) as [number, number];
  const r = grid.getBoundingClientRect();
  return h0 * 60 + ((y - r.top) / (r.height || 1)) * (h1 - h0) * 60;
};

const DEFAULT_VIEWS: EventCalendarView[] = ['month', 'week'];
const MINUTE = 60_000;
/** Day view: the shortest box an event gets (minutes), so its one line of text fits. */
const MIN_EVENT = 30;

/** CSSOM, not a style attribute: strict CSP pages block inline styles. */
const place = (css: Partial<CSSStyleDeclaration>) => (el: HTMLElement | null) => {
  if (el) Object.assign(el.style, css);
};
const pct = (n: number) => `${n * 100}%`;

/**
 * Side-by-side columns for overlapping events (minutes from midnight, sorted by start):
 * each takes the first free column, and events that overlap in a chain share one column count.
 */
function dayColumns<T extends { from: number; to: number }>(items: T[]): (T & { col: number; cols: number })[] {
  const out: (T & { col: number; cols: number })[] = [];
  let ends: number[] = [];
  let group: (T & { col: number; cols: number })[] = [];
  const flush = () => {
    for (const g of group) g.cols = ends.length;
    out.push(...group);
    ends = [];
    group = [];
  };
  for (const item of items) {
    if (group.length && item.from >= Math.max(...ends)) flush();
    let col = ends.findIndex((end) => end <= item.from);
    if (col < 0) col = ends.length;
    ends[col] = item.to;
    group.push({ ...item, col, cols: 1 });
  }
  flush();
  return out;
}

function localeWeekStart(locale: string | undefined): Day {
  try {
    const loc = new Intl.Locale(locale ?? new Intl.DateTimeFormat().resolvedOptions().locale) as Intl.Locale & {
      getWeekInfo?: () => { firstDay: number };
      weekInfo?: { firstDay: number };
    };
    const firstDay = loc.getWeekInfo?.().firstDay ?? loc.weekInfo?.firstDay;
    return (firstDay ? firstDay % 7 : 0) as Day;
  } catch {
    return 0;
  }
}

/**
 * A month or week grid of events, one day by the hour, or an agenda list. Display only: your app owns the events and
 * decides what a click on an event or a day does.
 */
export function EventCalendar({
  events,
  date: dateProp,
  defaultDate,
  onDateChange,
  view: viewProp,
  defaultView = 'month',
  onViewChange,
  onEventClick,
  onDayClick,
  maxEventsPerDay = 3,
  weekStartsOn: weekStartsOnProp,
  views = DEFAULT_VIEWS,
  now,
  onEventMove,
  renderDayAction,
  eventActions,
  legend,
  className,
  loading,
  emptyState,
  errorState,
}: EventCalendarProps) {
  const t = useNexubMessages();
  const { dir } = useLocale();
  const intlLocale = useIntlLocale();
  const [date = new Date(), setDate] = useControllableState<Date>({
    value: dateProp,
    defaultValue: defaultDate ?? new Date(),
    onChange: onDateChange,
  });
  const [view = 'month', setView] = useControllableState<EventCalendarView>({
    value: viewProp,
    defaultValue: defaultView,
    onChange: onViewChange,
  });
  const weekStartsOn = weekStartsOnProp ?? localeWeekStart(intlLocale);
  const opts = { weekStartsOn };
  const month = view === 'month';
  const oneDay = view === 'day';
  const agenda = view === 'agenda';

  const first = oneDay ? startOfDay(date) : agenda ? startOfMonth(date) : startOfWeek(month ? startOfMonth(date) : date, opts);
  const last = oneDay ? endOfDay(date) : agenda ? endOfMonth(date) : endOfWeek(month ? endOfMonth(date) : date, opts);
  const days: Date[] = [];
  for (let d = first; d <= last; d = addDays(d, 1)) days.push(d);
  const weeks: Date[][] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));

  const sorted = React.useMemo(
    () => [...events].sort((a, b) => a.start.getTime() - b.start.getTime()),
    [events],
  );
  // While an event is being moved it is drawn at its new place: that is the drop preview.
  const [moving, setMoving] = React.useState<Move | null>(null);
  const [announcement, setAnnouncement] = React.useState('');
  const shown = moving
    ? sorted.map((e) => (e.id === moving.id ? { ...e, ...shifted(e, moving) } : e)).sort((a, b) => a.start.getTime() - b.start.getTime())
    : sorted;
  const eventsOn = (day: Date) =>
    shown.filter((e) => e.start <= endOfDay(day) && (e.end ?? e.start) >= startOfDay(day));

  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(intlLocale, o);
  const timeFmt = fmt({ timeStyle: 'short' });
  const fullFmt = fmt({ dateStyle: 'full' });
  const title = oneDay
    ? fullFmt.format(date)
    : month || agenda
      ? fmt({ month: 'long', year: 'numeric' }).format(date)
      : fmt({ month: 'short', day: 'numeric', year: 'numeric' }).formatRange(days[0]!, days[6]!);
  const today = now ?? new Date();
  // The now line needs the minute, which the server cannot know: without a fixed `now`
  // it appears after mount, so server HTML and the first client render match.
  const [mountedNow, setMountedNow] = React.useState<Date>();
  React.useEffect(() => {
    if (!now) setMountedNow(new Date());
  }, [now]);
  const lineNow = now ?? mountedNow;
  const step = (n: number) => setDate(oneDay ? addDays(date, n) : month || agenda ? addMonths(date, n) : addWeeks(date, n));
  const [previous, next] = oneDay ? [t.previousDay, t.nextDay] : month || agenda ? [t.previousMonth, t.nextMonth] : [t.previousWeek, t.nextWeek];
  const viewLabels: Record<EventCalendarView, string> = { month: t.monthView, week: t.weekView, day: t.dayView, agenda: t.agendaView };
  const offered = views.includes(view) ? views : [...views, view];
  const headingId = React.useId();
  const [Back, Forward] = dir === 'rtl' ? [ChevronRight, ChevronLeft] : [ChevronLeft, ChevronRight];
  const states = { loading, emptyState, errorState };
  const busy = dataBusy(states);
  // Error replaces the grid; loading and empty keep it (null skeleton and text: the grid draws them itself).
  const state = dataState(states, !sorted.some((e) => e.start <= endOfDay(last) && (e.end ?? e.start) >= startOfDay(first)), null, null);

  const rootRef = React.useRef<HTMLDivElement>(null);
  const hintId = React.useId();
  const refocus = React.useRef<string | null>(null);
  const dragged = React.useRef(false);
  const original = (id: string) => events.find((e) => e.id === id)!;
  const when = (e: CalendarEvent, start: Date) => fmt(e.allDay ? { dateStyle: 'full' } : { dateStyle: 'full', timeStyle: 'short' }).format(start);
  const preview = (m: Move) => {
    const e = original(m.id);
    const { start } = shifted(e, m);
    if (start < first || start > last) setDate(start);
    setMoving(m);
    return { e, start };
  };
  const finish = (m: Move | null, keyboard?: boolean) => {
    if (keyboard && moving) refocus.current = moving.id;
    setMoving(null);
    if (!m) return setAnnouncement(t.eventMoveCancelled);
    const e = original(m.id);
    if (!m.days && !m.mins) return;
    const range = shifted(e, m);
    setAnnouncement(t.eventMoved(e.title, when(e, range.start)));
    onEventMove?.(e, range);
  };
  // A keyboard move redraws the event in another cell: keep focus on it.
  React.useEffect(() => {
    const id = moving && !moving.pointer ? moving.id : refocus.current;
    if (id == null) return;
    refocus.current = null;
    [...(rootRef.current?.querySelectorAll<HTMLElement>('[data-nx-event]') ?? [])].find((el) => el.dataset.nxEvent === id)?.focus();
  });

  const onMoveKey = (ev: React.KeyboardEvent, e: CalendarEvent) => {
    const active = moving?.id === e.id && !moving.pointer ? moving : null;
    if (active && (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Escape')) {
      ev.preventDefault();
      ev.stopPropagation();
      return finish(ev.key === 'Escape' ? null : active, true);
    }
    const horizontal = ev.key === 'ArrowLeft' || ev.key === 'ArrowRight';
    if ((!horizontal && ev.key !== 'ArrowUp' && ev.key !== 'ArrowDown') || (!active && !ev.altKey) || (moving && !active)) return;
    ev.preventDefault();
    const m = active ?? { id: e.id, days: 0, mins: 0 };
    const sign = ev.key === 'ArrowRight' || ev.key === 'ArrowDown' ? 1 : -1;
    const next = horizontal
      ? { ...m, days: m.days + sign * (dir === 'rtl' ? -1 : 1) }
      : oneDay && !e.allDay
        ? { ...m, mins: m.mins + sign * SNAP }
        : { ...m, days: m.days + sign * (oneDay ? 1 : 7) };
    const { start } = preview(next);
    setAnnouncement(t.eventMoveTo(e.title, when(e, start)));
  };

  const onPointerDown = (ev: React.PointerEvent, e: CalendarEvent) => {
    if (ev.button !== 0 || moving) return;
    const [x0, y0] = [ev.clientX, ev.clientY];
    const grid = (ev.currentTarget as HTMLElement).closest<HTMLElement>('[data-nx-hours]');
    // Where on the event it was grabbed: a day of a multi-day event, or minutes into a timed one.
    const grabDay = dayOf(ev.currentTarget);
    const grabDays = grabDay ? differenceInCalendarDays(grabDay, e.start) : 0;
    const startMins = (e.start.getTime() - startOfDay(e.start).getTime()) / MINUTE;
    const grabMins = grid ? minuteAt(grid, y0) - startMins : 0;
    let m: Move | null = null;
    const targetAt = (x: number, y: number): Move | null => {
      const el = document.elementFromPoint(x, y);
      if (grid) {
        const over = el?.closest<HTMLElement>('[data-nx-hours]');
        const at = Math.min(1440 - SNAP, Math.max(0, Math.round((minuteAt(over ?? grid, y) - grabMins) / SNAP) * SNAP));
        return over ? { id: e.id, days: 0, mins: at - startMins, pointer: true } : null;
      }
      const day = dayOf(el);
      return day ? { id: e.id, days: differenceInCalendarDays(day, e.start) - grabDays, mins: 0, pointer: true } : null;
    };
    const move = (p: PointerEvent) => {
      if (!m && Math.hypot(p.clientX - x0, p.clientY - y0) < 4) return;
      m = targetAt(p.clientX, p.clientY) ?? m ?? { id: e.id, days: 0, mins: 0, pointer: true };
      setMoving(m);
    };
    const end = (drop: boolean) => () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', cancel);
      window.removeEventListener('keydown', key);
      if (!m) return;
      dragged.current = true;
      setTimeout(() => (dragged.current = false));
      finish(drop ? m : null);
    };
    const up = end(true);
    const cancel = end(false);
    const key = (k: KeyboardEvent) => k.key === 'Escape' && cancel();
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', cancel);
    window.addEventListener('keydown', key);
  };

  const chip = 'block w-full truncate rounded-shape-min px-1.5 py-0.5 text-start text-label-md';
  /** An event as a button (clickable or movable) or plain text. */
  const eventNode = (e: CalendarEvent, cls: string, body: React.ReactNode) => {
    const movable = !!onEventMove && e.editable !== false;
    const c = cn(cls, moving?.id === e.id && 'outline-2 outline-offset-1 outline-dashed outline-[var(--color-primary)]', movable && 'cursor-grab touch-none');
    return onEventClick || movable ? (
      <button
        ref={paint(e.color)}
        type="button"
        data-nx-event={e.id}
        aria-describedby={movable ? hintId : undefined}
        className={cn(c, 'hover:opacity-90')}
        onClick={() => !dragged.current && onEventClick?.(e)}
        onKeyDown={movable ? (ev) => onMoveKey(ev, e) : undefined}
        onPointerDown={movable ? (ev) => onPointerDown(ev, e) : undefined}
        // Removing the old button (the event moved cells) blurs with no relatedTarget; that is not a cancel.
        onBlur={(ev) => moving?.id === e.id && !moving.pointer && ev.relatedTarget && finish(null)}
      >
        {body}
      </button>
    ) : (
      <span ref={paint(e.color)} className={c}>
        {body}
      </span>
    );
  };
  /**
   * The event with its actions: beside it (`inline`, agenda and all-day), in its top corner (`corner`, day view),
   * or over its end on hover and focus (month and week cells, so the layout does not change).
   */
  const withActions = (e: CalendarEvent, node: React.ReactNode, mode?: 'inline' | 'corner') => {
    const actions = eventActions?.(e);
    if (actions == null) return node;
    return mode === 'inline' ? (
      <div className="flex items-center gap-1">
        <div className="min-w-0 flex-1">{node}</div>
        {actions}
      </div>
    ) : (
      <div className={cn('group relative', mode && 'size-full')}>
        {node}
        <div
          className={cn(
            'absolute end-0 flex items-center',
            mode ? 'top-0' : 'inset-y-0 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100',
          )}
        >
          {actions}
        </div>
      </div>
    );
  };
  const timed = (time: string, title: string) => (
    <>
      {time && <span className="me-1 tabular-nums font-medium">{time}</span>}
      {title}
    </>
  );

  return (
    <div ref={rootRef} className={cn('flex flex-col gap-3', className)}>
      <div className="flex flex-wrap items-center gap-2">
        <h2 aria-live="polite" className="me-auto text-title-lg font-semibold text-[var(--color-on-surface)]">
          {title}
        </h2>
        <Button variant="outlined" size="sm" onClick={() => setDate(now ?? new Date())}>
          {t.today}
        </Button>
        <IconButton variant="ghost" size="sm" label={previous} onClick={() => step(-1)}>
          <Back size="sm" aria-hidden="true" />
        </IconButton>
        <IconButton variant="ghost" size="sm" label={next} onClick={() => step(1)}>
          <Forward size="sm" aria-hidden="true" />
        </IconButton>
        <SegmentedControl.Root
          size="sm"
          aria-label={t.calendarView}
          value={view}
          onValueChange={(v) => v && setView(v as EventCalendarView)}
        >
          {offered.map((v) => (
            <SegmentedControl.Item key={v} value={v}>
              {viewLabels[v]}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl.Root>
      </div>
      {legend && legend.length > 0 && (
        <ul aria-label={t.calendarLegend} className="flex flex-wrap gap-x-4 gap-y-1 text-label-md text-[var(--color-on-surface-variant)]">
          {legend.map((l) => (
            <li key={l.label} className="flex items-center gap-1.5">
              <span ref={paint(l.color)} aria-hidden="true" className={cn('size-2.5 rounded-full', markerOf(l))} />
              {l.label}
            </li>
          ))}
        </ul>
      )}
      {onEventMove && (
        <>
          <span id={hintId} hidden>
            {t.eventMoveHint}
          </span>
          <span aria-live="polite" className="sr-only">
            {announcement}
          </span>
        </>
      )}

      {state != null && state === errorState ? (
        <div className="flex min-h-80 flex-col justify-center">{state}</div>
      ) : oneDay ? (
        <>
          {renderDayAction && <div className="flex justify-end">{renderDayAction(first)}</div>}
          <DayGrid
            day={first}
            events={busy ? [] : eventsOn(first)}
            now={lineNow && isSameDay(first, lineNow) ? lineNow : undefined}
            busy={busy}
            allDayLabel={t.allDay}
            hourFmt={fmt({ hour: 'numeric' })}
            timeFmt={timeFmt}
            renderEvent={(e, time, cls) =>
              withActions(e, eventNode(e, cn(cls, toneOf(e)), <span className="block truncate">{timed(time, e.title)}</span>), time ? 'corner' : 'inline')
            }
          />
          {state != null && <div className="flex flex-col">{state}</div>}
        </>
      ) : agenda ? (
        <>
          <div aria-busy={busy} className="flex flex-col gap-4">
            {busy && Array.from({ length: 3 }, (_, i) => <Skeleton key={i} shape="rect" className="h-10 rounded-shape-min" />)}
            {!busy &&
              days.map((d) => {
                const list = eventsOn(d);
                if (!list.length) return null;
                const id = `${headingId}-${format(d, 'yyyy-MM-dd')}`;
                return (
                  <section key={id} aria-labelledby={id}>
                    <div className="flex items-center gap-2 border-b border-[var(--color-outline-variant)] pb-1">
                      <h3
                        id={id}
                        aria-current={isSameDay(d, today) ? 'date' : undefined}
                        className="me-auto text-label-lg font-medium text-[var(--color-on-surface-variant)] aria-[current]:text-[var(--color-primary-text)]"
                      >
                        {fullFmt.format(d)}
                      </h3>
                      {renderDayAction?.(d)}
                    </div>
                    <ul className="flex flex-col">
                      {list.map((e) => (
                        <li key={e.id}>
                          {withActions(e, eventNode(
                            e,
                            'flex min-h-10 w-full items-center gap-3 rounded-shape-min px-1 py-1 text-start text-body-sm text-[var(--color-on-surface)]',
                            <>
                              <span aria-hidden="true" className={cn('size-2 shrink-0 rounded-full', markerOf(e))} />
                              <span className="w-16 shrink-0 tabular-nums text-[var(--color-on-surface-variant)]">
                                {e.allDay || !isSameDay(e.start, d) ? t.allDay : timeFmt.format(e.start)}
                              </span>
                              <span className="min-w-0 truncate">{e.title}</span>
                            </>,
                          ), 'inline')}
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
          </div>
          {state != null && <div className="flex flex-col">{state}</div>}
        </>
      ) : (
        <>
          <table aria-busy={busy} className="w-full table-fixed border-collapse text-body-sm">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr>
                {weeks[0]!.map((d) => (
                  <th
                    key={d.getDay()}
                    scope="col"
                    abbr={fmt({ weekday: 'long' }).format(d)}
                    className="pb-2 text-label-md font-medium text-[var(--color-on-surface-muted)]"
                  >
                    {fmt({ weekday: 'short' }).format(d)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week) => (
                <tr key={week[0]!.toISOString()}>
                  {week.map((day) => {
                    const list = busy ? [] : eventsOn(day);
                    let shown = month ? list.slice(0, maxEventsPerDay) : list;
                    // The event being moved always shows, so the preview and focus stay visible.
                    const mover = moving && list.find((e) => e.id === moving.id);
                    if (mover && !shown.includes(mover)) shown = [...shown.slice(0, -1), mover];
                    const hidden = list.length - shown.length;
                    const isToday = isSameDay(day, today);
                    const outside = month && !isSameMonth(day, date);
                    const dayNumber = <DayNumber day={day} label={fullFmt.format(day)} isToday={isToday} muted={outside} onClick={onDayClick} />;
                    return (
                      <td
                        key={day.toISOString()}
                        data-nx-day={onEventMove ? format(day, 'yyyy-MM-dd') : undefined}
                        aria-current={isToday ? 'date' : undefined}
                        className={cn(
                          'border border-[var(--color-outline-variant)] p-1 align-top',
                          month ? 'h-28' : 'h-80',
                          outside && 'bg-[var(--color-surface-container-low)]',
                        )}
                      >
                        {renderDayAction ? (
                          <div className="flex items-center justify-between gap-1">
                            {dayNumber}
                            {renderDayAction(day)}
                          </div>
                        ) : (
                          dayNumber
                        )}
                        {busy && <Skeleton shape="rect" className="mt-1 h-5 rounded-shape-min" />}
                        <ul className="mt-1 flex flex-col gap-0.5">
                          {shown.map((e) => {
                            const time = e.allDay || !isSameDay(e.start, day) ? '' : timeFmt.format(e.start);
                            return <li key={e.id}>{withActions(e, eventNode(e, cn(chip, toneOf(e)), timed(time, e.title)))}</li>;
                          })}
                        </ul>
                        {hidden > 0 &&
                          (onDayClick ? (
                            <button
                              type="button"
                              className="min-h-6 px-1.5 text-label-md text-[var(--color-on-surface-variant)] hover:underline"
                              onClick={() => onDayClick(day)}
                            >
                              {t.moreCount(hidden)}
                            </button>
                          ) : (
                            <span className="mt-0.5 block px-1.5 text-label-md text-[var(--color-on-surface-variant)]">
                              {t.moreCount(hidden)}
                            </span>
                          ))}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          {state != null && <div className="flex flex-col">{state}</div>}
        </>
      )}
    </div>
  );
}

/** Day view: all-day events in a strip, timed ones on an hour grid in start order. */
function DayGrid({
  day,
  events,
  now,
  busy,
  allDayLabel,
  hourFmt,
  timeFmt,
  renderEvent,
}: {
  day: Date;
  events: CalendarEvent[];
  /** Set when `day` is today. */
  now: Date | undefined;
  busy: boolean | undefined;
  allDayLabel: string;
  hourFmt: Intl.DateTimeFormat;
  timeFmt: Intl.DateTimeFormat;
  renderEvent: (e: CalendarEvent, time: string, cls: string) => React.ReactNode;
}) {
  const dayStart = startOfDay(day).getTime();
  const minutes = (d: Date) => Math.min(1440, Math.max(0, (d.getTime() - dayStart) / MINUTE));
  const allDay: CalendarEvent[] = [];
  const spans: { e: CalendarEvent; from: number; to: number; time: string }[] = [];
  for (const e of events) {
    const from = minutes(e.start);
    // No end: an hour. Too short to hold its label: the minimum.
    const to = Math.max(e.end ? minutes(e.end) : from + 60, from + MIN_EVENT);
    if (e.allDay || (from === 0 && to >= 1440)) allDay.push(e);
    else {
      const end = e.end && new Date(Math.min(e.end.getTime(), dayStart + 1440 * MINUTE));
      const start = new Date(Math.max(e.start.getTime(), dayStart));
      // Two formats joined here, not formatRange: Node and browsers space a range differently,
      // which breaks hydration.
      spans.push({ e, from: Math.min(from, 1440 - MIN_EVENT), to: Math.min(to, 1440), time: end ? `${timeFmt.format(start)} – ${timeFmt.format(end)}` : timeFmt.format(start) });
    }
  }
  const nowAt = now ? minutes(now) : undefined;
  // ponytail: no scroll container. The grid shows 08:00–18:00, stretched to hold every event and "now".
  const marks = [...spans.flatMap((s) => [s.from, s.to]), ...(nowAt === undefined ? [] : [nowAt])];
  const firstHour = Math.min(8, ...marks.map((m) => Math.floor(m / 60)));
  const lastHour = Math.max(18, ...marks.map((m) => Math.ceil(m / 60)));
  const total = (lastHour - firstHour) * 60;
  const at = (m: number) => pct((m - firstHour * 60) / total);
  // A column, so the label sits at the top of a tall event instead of a button's vertical centre.
  const chip = 'flex size-full flex-col overflow-hidden rounded-shape-min px-1.5 py-0.5 text-start text-label-md';

  return (
    <div aria-busy={busy} className="flex flex-col gap-2">
      {allDay.length > 0 && (
        <ul aria-label={allDayLabel} className="flex flex-col gap-0.5">
          {allDay.map((e) => (
            <li key={e.id}>{renderEvent(e, '', 'block w-full truncate rounded-shape-min px-1.5 py-0.5 text-start text-label-md')}</li>
          ))}
        </ul>
      )}
      <div className="relative" data-nx-hours={`${firstHour}-${lastHour}`}>
        {Array.from({ length: lastHour - firstHour }, (_, i) => (
          <div key={i} aria-hidden="true" className="h-12 border-t border-[var(--color-outline-variant)]">
            <span className="block w-12 pt-0.5 text-label-sm tabular-nums text-[var(--color-on-surface-muted)]">
              {hourFmt.format(new Date(dayStart + (firstHour + i) * 60 * MINUTE))}
            </span>
          </div>
        ))}
        {busy && <Skeleton shape="rect" className="absolute inset-y-1 start-12 end-0 rounded-shape-min" />}
        <ul className="absolute inset-y-0 start-12 end-0">
          {dayColumns(spans).map(({ e, from, to, time, col, cols }) => (
            <li
              key={e.id}
              ref={place({ top: at(from), height: pct((to - from) / total), insetInlineStart: pct(col / cols), width: pct(1 / cols) })}
              className="absolute p-px"
            >
              {renderEvent(e, time, chip)}
            </li>
          ))}
        </ul>
        {nowAt !== undefined && (
          <div
            ref={place({ top: at(nowAt) })}
            data-now=""
            aria-hidden="true"
            className="pointer-events-none absolute start-12 end-0 border-t-2 border-[var(--color-error)]"
          />
        )}
      </div>
    </div>
  );
}

function DayNumber({
  day,
  label,
  isToday,
  muted,
  onClick,
}: {
  day: Date;
  label: string;
  isToday: boolean;
  muted: boolean;
  onClick?: (date: Date) => void;
}) {
  const cls = cn(
    'inline-flex size-7 items-center justify-center rounded-full text-label-md tabular-nums',
    isToday
      ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)]'
      : muted
        ? 'text-[var(--color-on-surface-muted)]'
        : 'text-[var(--color-on-surface)]',
  );
  const n = day.getDate();
  return onClick ? (
    <button
      type="button"
      aria-label={label}
      className={cn(cls, !isToday && 'hover:bg-[var(--color-surface-container-high)]')}
      onClick={() => onClick(day)}
    >
      {n}
    </button>
  ) : (
    <time dateTime={format(day, 'yyyy-MM-dd')} className={cls}>
      <span aria-hidden="true">{n}</span>
      <span className="sr-only">{label}</span>
    </time>
  );
}
