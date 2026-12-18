import { type DateValue, parseDate } from '@internationalized/date';
import { Calendar } from '@workspace/ds/calendar';
import { DatePicker } from '@workspace/ds/date-picker';
import { Field } from '@workspace/ds/field';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';

import { shiftUtcDay, type UtcDay } from '../../../lib/utc-day';
import { checkCustomSpan, type DashboardRange, MAX_SPAN_DAYS, MIN_SPAN_DAYS } from '../model/range';
import { SPAN_PRESETS } from '../model/range-presets';

type Draft = Readonly<{ start: DateValue, end: DateValue }> | null;

type RangePickerProps = Readonly<{
  /** The span the page shows; the picker always shows it until the operator types another. */
  range: DashboardRange
  today: UtcDay
  onSelect: (range: DashboardRange) => void
}>;

/**
 * Picks a custom span. It keeps a draft and navigates only when the draft is a valid span. Mount it with a `key` that
 * changes with every navigation, so a change of the URL replaces the draft.
 */
export function RangePicker({ range, today, onSelect }: RangePickerProps): React.JSX.Element {
  const [draft, setDraft] = React.useState<Draft>({ start: parseDate(range.from), end: parseDate(range.to) });
  const check = draft === null ? null : checkCustomSpan(draft.start.toString(), draft.end.toString(), today);
  const isTooShort = check !== null && !check.ok && check.problem === 'too-short';

  const change = (next: Draft): void => {
    setDraft(next);
    if (next === null) {
      return;
    }
    const nextCheck = checkCustomSpan(next.start.toString(), next.end.toString(), today);
    if (nextCheck.ok && (range.key !== 'custom' || nextCheck.range.from !== range.from || nextCheck.range.to !== range.to)) {
      onSelect(nextCheck.range);
    }
  };

  // A field fills its row by default; the picker hugs its content so it can sit beside the presets.
  return (
    <Field.Root invalid={isTooShort} render={<Stack />}>
      <DatePicker.RangeRoot
        aria-label="Custom range"
        value={draft}
        onChange={change}
        minValue={parseDate(shiftUtcDay(today, 1 - MAX_SPAN_DAYS))}
        maxValue={parseDate(today)}
        isInvalid={isTooShort}
        width="hug"
      >
        <DatePicker.Group>
          <DatePicker.Input slot="start" />
          <DatePicker.Separator />
          <DatePicker.Input slot="end" />
          <DatePicker.Trigger />
        </DatePicker.Group>
        <DatePicker.Popup>
          <DatePicker.Presets aria-label="Quick spans">
            {SPAN_PRESETS.map((preset) => {
              const { from, to } = preset.span(today);
              return (
                <DatePicker.Preset
                  key={preset.id}
                  value={{ start: parseDate(from), end: parseDate(to) }}
                  // The span rules refuse some of them, such as a month that has just begun.
                  isDisabled={!checkCustomSpan(from, to, today).ok}
                >
                  {preset.label}
                </DatePicker.Preset>
              );
            })}
          </DatePicker.Presets>
          <Calendar.RangeGroup />
        </DatePicker.Popup>
      </DatePicker.RangeRoot>
      <Field.Error>Pick at least {MIN_SPAN_DAYS} days</Field.Error>
    </Field.Root>
  );
}
