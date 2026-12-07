# Date Range Picker

Dual-calendar date range selector.

- Package: `@nexub/react` · Category: Form & Input · Status: stable
- Import: `import { DateRangePicker } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/date-range-picker

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `{ from: Date \| undefined; to: Date \| undefined }` |  | Controlled date range value. |
| `onChange` | `(range: { from: Date \| undefined; to: Date \| undefined }) => void` |  | Callback invoked when the selected range changes. |
| `locale` | `Locale (date-fns)` |  | Month and weekday names, week start and the trigger format. Defaults to the NexubProvider `dateLocale`; the calendar also follows the provider `dir`, so arrows flip in RTL. |
| `placeholder` | `string` | `'Select date range'` | Placeholder text shown in the trigger input when no range is selected. |
| `disabled` | `boolean` | `false` | Disables the trigger input and calendar popover. |
| `minDate` | `Date` |  | Earliest selectable date. Dates before this are greyed out. |
| `maxDate` | `Date` |  | Latest selectable date. Dates after this are greyed out. |
| `aria-label` | `string` |  | Field name for screen readers; the selected value is appended. |
| `id` | `string` |  | Id for the trigger button, e.g. to pair with a <label htmlFor>. |
| `presets` | `boolean \| { label: string; range: (today: Date) => DateRange }[]` |  | `true` adds Today, Last 7 days, Last 30 days, Month to date and Last month beside the calendar; or pass your own (5.5). |
| `timeZone` | `string` |  | IANA zone the dates mean, e.g. `Europe/London`. Shown under the calendar; presets count "today" there (5.5). `todayIn(zone)` is exported. |
| `endExclusive` | `boolean` |  | 11.2: `to` is the day after the last day (half-open), in and out; the calendar still shows the last day. |
| `onComplete` | `(range: { from: Date; to: Date }) => void` |  | 11.2: called once both ends are set (the second day picked, or a preset). |

## Example: Default

```tsx
import { DateRangePicker } from '@nexub/react';

export default function Example() {
  return <DateRangePicker placeholder="Select date range…" />;
}
```

More examples (Controlled, Presets and time zone, Half-open stay): https://nexub-ds-docs.pages.dev/components/date-range-picker
