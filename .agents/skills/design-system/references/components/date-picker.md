# DatePicker

`DatePicker` is a typed date field with a calendar popup, for one date or a span of dates.

Source: `packages/ds/src/components/date-picker/DatePicker.tsx`.

## Role

- Use `DatePicker.Root` for one date that the user types by its parts or picks in a popup.
- Use `DatePicker.RangeRoot` for a span: a start field, an end field, and two calendars.
- Use [`Calendar`](calendar.md) for a grid of days that stays visible on a page.
- Wrap it in [`Field`](field.md) for a label, a description, and an error. Give the picker an `aria-label` when no
  label is visible.
- Dates are `@internationalized/date` values, as in [`Calendar`](calendar.md).

## Markup

`DatePicker` is a compound component built on the react-aria date picker. Without `children`, `Root` and
`RangeRoot` render the usual assembly: a `Group` with an `Input` (a start and an end `Input` with a `Separator` in a
range) and a `Trigger`, then a `Popup` that holds the calendar.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | react-aria date picker | One date; holds the popover state and the layout settings |
| `RangeRoot` | react-aria date range picker | A span; adds `today` for presets |
| `Group` | [`InputGroup.Root`](input-group.md) | The box of the field; the popup is placed against it |
| `Input` | react-aria date input | One `Segment` per part of the date |
| `Segment` | react-aria date segment | A ghost [`Control.Box`](control.md) for a part, plain text for a literal |
| `Separator` | `<span>` | The dash between the start and end inputs; hidden from assistive technology |
| `Trigger` | [`Control.Action`](control.md) | A ghost icon button with a `calendar` icon, at the end of the [`InputGroup.Root`](input-group.md) |
| `Popup` | [`Popover`](popover.md) | Holds a horizontal [`Popover.Content`](popover.md) with the calendar |
| `Presets` | [`Stack`](stack.md) | A group of quick spans |
| `Preset` | [`Control.Action`](control.md) | A button for one span |

- Each part has `data-date-picker` set to its name: `root`, `group`, `input`, `segment`, `separator`, `addon` (the
  wrapper of the trigger), `trigger`, `popup`, `content`, `presets`, `preset`.
- `RangeRoot` also sets `data-date-picker-mode="range"`.
- react-aria sets `data-focused`, `data-invalid`, `data-disabled`, `data-placeholder`, `data-focus-visible`, and
  `data-type` on the parts. A segment with a `data-placeholder` shows its placeholder in the muted colour.
- A `Preset` sets `data-active` and `aria-pressed` while the picker holds exactly its span.
- Without `children`, `Popup` holds a [`Calendar.Root`](calendar.md), or in a range a
  [`Calendar.RangeGroup`](calendar.md) that takes its value and settings from the picker.
- Pressing the trigger toggles the popup. Closing it returns focus to the trigger.
- `Group` and `Popup` throw outside `Root` or `RangeRoot`. `Preset` and `usePreset` throw outside `RangeRoot`.
  `Separator` and `Presets` need no picker context to render.
- `className` reaches the element on `Group`, `Segment`, `Presets`, and `Preset`. `Root`, `RangeRoot`, `Input`,
  `Separator`, `Trigger`, and `Popup` accept it in their types but do not pass it on.

## Examples

A picker with one date, and a range picker:

```tsx
import { parseDate } from '@internationalized/date';
import { DatePicker } from '@workspace/ds/date-picker';

<DatePicker.Root aria-label="Date" defaultValue={parseDate('2026-12-12')} />

<DatePicker.RangeRoot
  aria-label="Dates"
  defaultValue={{ start: parseDate('2026-12-10'), end: parseDate('2026-12-16') }}
/>
```

A picker in a field, bound to a window:

```tsx
import { Field } from '@workspace/ds/field';
import { Text } from '@workspace/ds/text';

<Field.Root>
  <Field.Label render={<Text />}>Due date</Field.Label>
  <DatePicker.Root
    aria-label="Due date"
    minValue={parseDate('2026-12-05')}
    maxValue={parseDate('2026-12-20')}
  />
  <Field.Description>Choose a day this month.</Field.Description>
</Field.Root>
```

A range picker with presets beside the calendar. A preset is a span, or a function of today for a span that moves
with the date. `today` is fixed here, so `Last 30 days` always starts before `minValue` and is disabled:

```tsx
import type { CalendarDate } from '@internationalized/date';
import { Calendar } from '@workspace/ds/calendar';

const last = (days: number) => (today: CalendarDate) => ({ start: today.subtract({ days: days - 1 }), end: today });

<DatePicker.RangeRoot aria-label="Dates" today={parseDate('2026-12-12')} minValue={parseDate('2026-12-01')}>
  <DatePicker.Group>
    <DatePicker.Input slot="start" />
    <DatePicker.Separator />
    <DatePicker.Input slot="end" />
    <DatePicker.Trigger />
  </DatePicker.Group>
  <DatePicker.Popup>
    <DatePicker.Presets aria-label="Quick ranges">
      <DatePicker.Preset value={last(7)}>Last 7 days</DatePicker.Preset>
      <DatePicker.Preset value={last(30)}>Last 30 days</DatePicker.Preset>
    </DatePicker.Presets>
    <Calendar.RangeGroup />
  </DatePicker.Popup>
</DatePicker.RangeRoot>
```

Preset chips above the field that keep the popup closed. `usePreset` gives the state and the press, and you draw
the control. The chips must sit inside `RangeRoot`, so put them in a `Presets` group before the field:

```tsx
import { Button } from '@workspace/ds/button';

type Span = (today: CalendarDate) => { start: CalendarDate; end: CalendarDate };

function Chip({ label, value }: { label: string; value: Span }) {
  const { isActive, isDisabled, select } = DatePicker.usePreset(value, { closeOnSelect: false });
  return (
    <Button
      variant={isActive ? 'base' : 'outline'}
      size="sm"
      aria-pressed={isActive}
      disabled={isDisabled}
      onClick={select}
    >
      {label}
    </Button>
  );
}

<DatePicker.RangeRoot aria-label="Dates" today={parseDate('2026-12-12')}>
  <DatePicker.Presets orientation="horizontal" aria-label="Quick ranges">
    <Chip label="Last 7 days" value={last(7)} />
  </DatePicker.Presets>
  <DatePicker.Group>
    <DatePicker.Input slot="start" />
    <DatePicker.Separator />
    <DatePicker.Input slot="end" />
    <DatePicker.Trigger />
  </DatePicker.Group>
  <DatePicker.Popup><Calendar.RangeGroup /></DatePicker.Popup>
</DatePicker.RangeRoot>
```

## API reference

### DatePicker.Root

`DatePicker.Root.Props<Value>` is the react-aria `DatePickerProps` without `children` and `className`, plus the
props below. `Value` extends `DateValue`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `field`, `outline`, `ghost` | `field` | How the field is painted; `field` matches `Input` and `Select` |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | One step of the control scale |
| `width` | `hug`, a step of the box size scale, or `full` | fills the parent | `hug` fits the content |
| `value`, `defaultValue` | `DateValue` or `null` | none | The date picked, controlled or at first |
| `onChange` | `(value) => void` | none | Runs with the new date |
| `minValue`, `maxValue` | `DateValue` | none | The earliest and latest date that can be picked |
| `isDateUnavailable` | `(date) => boolean` | none | Marks a date as taken; in `RangeRoot` it also gets the anchor, see below |
| `isDisabled`, `isReadOnly`, `isInvalid`, `isRequired` | `boolean` | `false` | The state of the field and the calendar |
| `shouldCloseOnSelect` | `boolean` or `() => boolean` | `true` | Whether picking a date closes the popup; a function decides at the time of the pick |
| `aria-label` | `string` | none | Names the group; give one when no label is visible |
| `className` | `string` | none | Accepted by the type; `Root` does not pass it on, so style `Group` instead |
| `children` | parts or a render function | the usual assembly | Without it the picker renders `Group` and `Popup` |

### DatePicker.RangeRoot

`DatePicker.RangeRoot.Props<Value>` takes the props of `Root`, except that `value`, `defaultValue`, and `onChange`
carry `{ start, end }`, plus:

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `isDateUnavailable` | `(date, anchorDate) => boolean` | none | Replaces the single-date form. `anchorDate` is the first end pressed in a half picked range, else `null` |
| `today` | `CalendarDate` | today in the local time zone | The day that function presets count from; pass it for the server's day or a fixed day in a test |

### DatePicker.Group

`DatePicker.Group.Props` is the react-aria group props without `className` and `children`, plus `className` and
`children`. It takes `variant`, `size`, and `width` from the root.

### DatePicker.Input

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `slot` | `start`, `end` | none | Required for each input in a range picker |
| `className` | `string` | none | Accepted by the type; not passed on |
| `children` | `(segment) => ReactNode` | a `Segment` for each part | Replaces the rendering of the segments |

### DatePicker.Segment

`DatePicker.Segment.Props` is the react-aria date segment props with a `className`. `segment` is required.

### DatePicker.Separator

`DatePicker.Separator.Props` is the `<span>` props. `children` defaults to an en dash (`–`).
`className` is not passed on.

### DatePicker.Trigger

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `children` | `ReactNode` | a `calendar` [`Icon`](icon.md) | The icon of the button |
| `aria-label` | `string` | set by react-aria | The accessible name |
| `style` | `CSSProperties` | none | Reaches the button; `className` is accepted but not passed on |

### DatePicker.Popup

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `className` | `string` | none | Accepted by the type; not passed on |
| `children` | `ReactNode` | the usual calendar | Put `Presets` and a calendar here; the order of the children picks the side |

### DatePicker.Presets

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `orientation` | `vertical`, `horizontal` | `vertical` | A list beside the calendar, or a row of chips; also sets `data-orientation` |
| `aria-label` | `string` | none | Names the group, which has `role="group"` |
| `className` | `string` | none | Reaches the stack |

### DatePicker.Preset

`DatePicker.Preset.Props` is `PresetOptions` plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `value` | `{ start, end }` or `(today) => { start, end }` | required | The span |
| `children` | `ReactNode` or `(state) => ReactNode` | required | The label, or a function of `{ isActive, isDisabled }` |
| `render` | `ReactElement` | a `<button>` | The element to render instead |
| `aria-label`, `className` | `string` | none | Forwarded to the button |
| `isDisabled` | `boolean` | `false` | Disables the preset whatever its span |
| `closeOnSelect` | `boolean` | `true` | Closes the popup after the span is set |
| `onSelect` | `(range) => void` | none | Runs with the span after it is set |

A preset is also disabled when its span is reversed, leaves `minValue` and `maxValue`, holds an unavailable day, or
the picker is disabled or read only. It is `secondary` while active and `ghost` otherwise.

### DatePicker.usePreset

`usePreset(value, options?)` takes a `value` as `Preset` does and the `isDisabled`, `closeOnSelect`, and `onSelect`
options. It returns `{ isActive, isDisabled, select }` and must be called inside `RangeRoot`.

### Exported types

`DatePicker.PresetOptions`, `DatePicker.PresetState` (`isActive`, `isDisabled`), `DatePicker.Size`, and
`DatePicker.Variant`.
