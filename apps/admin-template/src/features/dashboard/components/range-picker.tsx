import { type DateValue,parseDate } from '@internationalized/date';
import { DatePicker } from '@workspace/ds/date-picker';
import { Field } from '@workspace/ds/field';
import * as React from 'react';

import { shiftUtcDay, type UtcDay } from '../../../lib/utc-day';
import { checkCustomSpan, type DashboardRange, MAX_SPAN_DAYS, MIN_SPAN_DAYS } from '../model/range';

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

  return (
    <Field.Root invalid={isTooShort}>
      <DatePicker.RangeRoot
        aria-label="Custom range"
        value={draft}
        onChange={change}
        minValue={parseDate(shiftUtcDay(today, 1 - MAX_SPAN_DAYS))}
        maxValue={parseDate(today)}
        isInvalid={isTooShort}
        width="hug"
      />
      <Field.Error>Pick at least {MIN_SPAN_DAYS} days</Field.Error>
    </Field.Root>
  );
}
