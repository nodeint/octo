'use client';

import {
  Calendar as CalendarPrimitive,
  composeRenderProps,
  type DateValue,
  RangeCalendar as RangeCalendarPrimitive,
} from 'react-aria-components';

import { Stack } from '../stack';
import { Grid, Header, Heading, NextButton, PrevButton } from './CalendarParts';

/**
 * A single date calendar. Without `children` it renders the usual assembly: a header with the previous and next
 * buttons around the month heading, and the grid of days. Pass `children` to compose the parts yourself.
 *
 * Dates are `@internationalized/date` values (`CalendarDate`, `parseDate`, `today`), so a calendar is free of the
 * time zone and the host `Date`.
 */
function Root<Value extends DateValue>({ className, children, ...props }: Root.Props<Value>): React.JSX.Element {
  return (
    <CalendarPrimitive<Value>
      data-calendar="root"
      className={className}
      {...props}
    >
      {composeRenderProps(children, (content) => <Stack gap="md">{content ?? <DefaultLayout />}</Stack>)}
    </CalendarPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.Root.Props`
namespace Root {
  export type Props<Value extends DateValue = DateValue> = Omit<
    React.ComponentProps<typeof CalendarPrimitive<Value>>,
    'children' | 'className'
  > & {
    className?: string;
    /** The parts of the calendar. Without it the calendar renders the usual assembly. */
    children?: React.ComponentProps<typeof CalendarPrimitive<Value>>['children'];
  };
}

/**
 * A calendar that picks a range of dates: the user presses a start day, then an end day. It takes the same parts as
 * `Calendar.Root`, and `value` and `onChange` carry `{ start, end }` instead of one date. A cell carries
 * `data-selection-start` and `data-selection-end` on the two ends of the picked range, besides `data-selected`.
 */
function RangeRoot<Value extends DateValue>(
  { className, children, ...props }: RangeRoot.Props<Value>,
): React.JSX.Element {
  return (
    <RangeCalendarPrimitive<Value>
      data-calendar="root"
      data-calendar-mode="range"
      className={className}
      {...props}
    >
      {composeRenderProps(children, (content) => <Stack gap="md">{content ?? <DefaultLayout />}</Stack>)}
    </RangeCalendarPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.RangeRoot.Props`
namespace RangeRoot {
  export type Props<Value extends DateValue = DateValue> = Omit<
    React.ComponentProps<typeof RangeCalendarPrimitive<Value>>,
    'children' | 'className'
  > & {
    className?: string;
    /** The parts of the calendar. Without it the calendar renders the usual assembly. */
    children?: React.ComponentProps<typeof RangeCalendarPrimitive<Value>>['children'];
  };
}

function DefaultLayout(): React.JSX.Element {
  return (
    <>
      <Header>
        <PrevButton />
        <Heading />
        <NextButton />
      </Header>
      <Grid />
    </>
  );
}

export { RangeRoot, Root };
