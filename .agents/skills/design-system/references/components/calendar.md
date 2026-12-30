# Calendar

`Calendar` is a grid of days to pick one date or a span of dates.

Source: `packages/ds/src/components/calendar/Calendar.tsx`.

## Role

- Use `Calendar` for a grid of days that stays visible on a page.
- Use [`DatePicker`](date-picker.md) for a typed date field that opens a calendar in a popup.
- Use `Calendar.Root` for one date and `Calendar.RangeRoot` for a span of dates in one month view.
- Use `Calendar.RangeGroup` for a span picked across two calendars that move on their own.
- Dates are `@internationalized/date` values (`CalendarDate`, `parseDate`, `today`), not the host `Date`.

## Markup

`Calendar` is a compound component built on the react-aria calendar. Without `children`, `Root` and `RangeRoot`
render the usual assembly: a `Header` with `PrevButton`, `Heading`, and `NextButton`, then a `Grid`.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | react-aria calendar | One date; holds a [`Stack`](stack.md) with `gap="md"` around its content |
| `RangeRoot` | react-aria range calendar | A span; the same parts and content as `Root` |
| `RangeGroup` | [`Stack`](stack.md) | Two `Root` calendars that share one range |
| `Header` | `<header>` | A [`Flex`](flex.md) that spaces the buttons and the heading |
| `Heading` | react-aria heading | A [`Text`](text.md) with `variant="label"`; names the grid |
| `PrevButton` | [`Control.Action`](control.md) | A ghost icon button with a `chevron-left` icon |
| `NextButton` | [`Control.Action`](control.md) | A ghost icon button with a `chevron-right` icon |
| `MonthSelect` | [`Select`](select.md) | Picks the month; use it in place of `Heading` |
| `YearSelect` | [`Select`](select.md) | Picks the year; use it in place of `Heading` |
| `Grid` | `<table>` | The days; without `children` it renders `GridHeader` and `GridBody` |
| `GridHeader` | `<thead>` | Takes a function of each weekday name |
| `HeaderCell` | `<th>` | One weekday name, as small muted [`Text`](text.md) |
| `GridBody` | `<tbody>` | Takes a function of each date |
| `Cell` | `<td>` with a focusable `<div>` | One day; the `<div>` is the focus target and holds the data attributes |

- Each part has `data-calendar` set to its name in kebab case: `root`, `header`, `heading`, `nav-button`, `grid`,
  `grid-header`, `header-cell`, `grid-body`, `cell`. `RangeGroup` sets `range-group`, its month header sets
  `month-heading`, and the selects set `month-select` and `year-select`.
- `RangeRoot` also sets `data-calendar-mode="range"`.
- The inner `<div>` of `Cell`, not the `<td>`, carries `data-calendar="cell"` and the react-aria state as
  `data-selected`, `data-today`, `data-outside-month`, `data-disabled`, `data-unavailable`, `data-hovered`,
  `data-pressed`, and `data-focus-visible`. In a `RangeRoot` it adds `data-selection-start` and
  `data-selection-end` on the two ends.
- In a `RangeGroup` each calendar is a `Root` with no value, so its cells carry none of the selection hooks above.
  The group paints the range itself: the two ends as filled days, the days between as a soft band, and nothing
  outside the month.
- Without `children`, a `Cell` paints its day by state: a filled day when selected, a soft band between the ends of
  a range, a secondary day for today, a subdued day outside the month or when unavailable, and a ghost day otherwise.
- An unavailable day is struck through. A disabled day is dimmed and ignores the pointer.
- `MonthSelect` and `YearSelect` must sit inside `Root` or `RangeRoot`, or they throw. `YearSelect` lists the years
  from `minValue` to `maxValue`, or 50 years either side of the visible one when a bound is missing.
- `RangeGroup` names its calendars `Start month` and `End month`, and keeps the first before the second: if the
  first reaches the month of the second, the second moves one month on; if the second reaches the month of the
  first, the first moves one month back. Inside a [`DatePicker.RangeRoot`](date-picker.md) it
  takes its value and settings from the picker.

## Examples

A calendar with the usual assembly:

```tsx
import { parseDate } from '@internationalized/date';
import { Calendar } from '@workspace/ds/calendar';

<Calendar.Root aria-label="Date" defaultValue={parseDate('2026-12-12')} />
```

A controlled calendar that stays inside a window and marks weekends as taken:

```tsx
import { type CalendarDate, isWeekend, parseDate } from '@internationalized/date';
import { useState } from 'react';

const [value, setValue] = useState<CalendarDate | null>(null);

<Calendar.Root
  aria-label="Date"
  value={value}
  onChange={setValue}
  minValue={parseDate('2026-12-05')}
  maxValue={parseDate('2026-12-20')}
  isDateUnavailable={(date) => isWeekend(date, 'en-US')}
/>
```

A header with month and year selects in place of the heading:

```tsx
import { Stack } from '@workspace/ds/stack';

<Calendar.Root aria-label="Date" minValue={parseDate('2020-01-01')} maxValue={parseDate('2030-12-31')}>
  <Calendar.Header>
    <Calendar.PrevButton />
    <Stack orientation="horizontal" gap="xs">
      <Calendar.MonthSelect />
      <Calendar.YearSelect />
    </Stack>
    <Calendar.NextButton />
  </Calendar.Header>
  <Calendar.Grid />
</Calendar.Root>
```

A range of dates in one calendar, and in two calendars that move on their own:

```tsx
<Calendar.RangeRoot
  aria-label="Dates"
  defaultValue={{ start: parseDate('2026-12-10'), end: parseDate('2026-12-16') }}
/>

<Calendar.RangeGroup onChange={(range) => { console.log(range.start, range.end); }} />
```

Two months side by side in one calendar. The second grid starts one month later:

```tsx
<Calendar.Root aria-label="Date" visibleDuration={{ months: 2 }}>
  <Calendar.Header>
    <Calendar.PrevButton />
    <Calendar.Heading />
    <Calendar.NextButton />
  </Calendar.Header>
  <Stack orientation="horizontal" gap="lg">
    <Calendar.Grid />
    <Calendar.Grid offset={{ months: 1 }} />
  </Stack>
</Calendar.Root>
```

## API reference

### Calendar.Root

`Calendar.Root.Props<Value>` is the react-aria `CalendarProps` without `children` and `className`, plus the props
below. `Value` extends `DateValue`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `value`, `defaultValue` | `DateValue` or `null` | none | The date picked, controlled or at first |
| `onChange` | `(value) => void` | none | Runs with the new date |
| `focusedValue` | `DateValue` or `null` | none | The date that holds focus, for a controlled calendar; it sets the visible month |
| `defaultFocusedValue` | `DateValue` or `null` | the picked date, else today | The date that holds focus at first, kept within `minValue` and `maxValue` |
| `onFocusChange` | `(date) => void` | none | Runs when the focused date changes |
| `minValue`, `maxValue` | `DateValue` or `null` | none | The earliest and latest date that can be picked |
| `isDateUnavailable` | `(date) => boolean` | none | Marks a date as taken: focusable, not pickable |
| `isDisabled` | `boolean` | `false` | Blocks every date |
| `isReadOnly` | `boolean` | `false` | Keeps the selection but blocks changing it |
| `isInvalid` | `boolean` | `false` | Marks the selection as invalid |
| `autoFocus` | `boolean` | `false` | Focuses the calendar on mount |
| `visibleDuration` | `DateDuration`: `years`, `months`, `weeks`, `days` | `{ months: 1 }` | The span the grid shows, such as two months or one week |
| `pageBehavior` | `visible`, `single` | `visible` | `visible` pages by the whole `visibleDuration`; `single` pages by one unit of it (one month, one week, one day) |
| `firstDayOfWeek` | `sun`, `mon`, `tue`, `wed`, `thu`, `fri`, `sat` | by locale | The first column of the grid |
| `aria-label` | `string` | none | Names the calendar; give one when no label is visible |
| `className` | `string` | none | Reaches the root |
| `children` | parts or a render function | the usual assembly | Without it the calendar renders `Header` and `Grid` |

### Calendar.RangeRoot

`Calendar.RangeRoot.Props<Value>` takes the props of `Root`, except that `value`, `defaultValue`, and `onChange` carry
`{ start, end }`, and `isDateUnavailable` is called with the date and the anchor of a half picked range.

### Calendar.RangeGroup

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `value`, `defaultValue` | `{ start, end }` or `null` | `null` | The range picked, controlled or at first |
| `onChange` | `(range) => void` | none | Runs with `{ start, end }` when the second end is pressed |
| `autoFocus`, `firstDayOfWeek`, `isDateUnavailable`, `isDisabled`, `isReadOnly`, `maxValue`, `minValue` | as in `Root` | from the enclosing picker | Shared by both calendars |
| `className` | `string` | none | Reaches the stack |

### Parts with props of their own

| Part | Props |
| --- | --- |
| `Header` | `Flex.Props<'header'>` without `render` |
| `Heading` | The react-aria heading props |
| `PrevButton`, `NextButton` | `children`, `className`, `style`, and `aria-label`; `slot` is fixed |
| `MonthSelect`, `YearSelect` | `className` and `aria-label`; the defaults are `Month` and `Year` |
| `Grid` | The react-aria grid props: `offset` moves the first month, `weekdayStyle` sets the weekday names |
| `GridHeader` | The react-aria grid header props; `children` is a function of each weekday name |
| `HeaderCell` | The react-aria header cell props; `children` is the name |
| `GridBody` | The react-aria grid body props; `children` is a function of each date |
| `Cell` | The react-aria cell props: `date`, and `children` as a node or a function of the day state |
