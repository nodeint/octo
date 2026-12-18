'use client';

import { type CalendarDate, getLocalTimeZone, toCalendarDate, today } from '@internationalized/date';
import { createContext, useContext, useEffect, useEffectEvent, useState } from 'react';
import {
  Calendar as CalendarPrimitive,
  type DateValue,
  RangeCalendarContext,
  type RangeCalendarProps,
  type RangeValue,
  useSlottedContext,
} from 'react-aria-components';

import { Stack } from '../stack';
import { Cell, Day, type DayEdge, type DayKind, Grid, GridBody, GridHeader, Header, HeaderCell, NextButton, PrevButton } from './CalendarParts';
import { Root } from './CalendarRoot';
import { MonthSelect, YearSelect } from './CalendarSelect';

/** A span of days, both ends included, with `start` never after `end`. */
export type DayRange = { readonly start: CalendarDate; readonly end: CalendarDate };

/** A range that is half picked: the day pressed first, and the day the pointer or the keyboard is on. */
export type Draft = { readonly anchor: CalendarDate; readonly hover: CalendarDate };

/** The focused day of each of the two calendars. The month of a day is the month its calendar shows. */
export type Views = { readonly first: CalendarDate; readonly second: CalendarDate };

export type ViewSide = keyof Views;

export type DayPaint = { readonly isStart: boolean; readonly isEnd: boolean };

function orderDays(a: CalendarDate, b: CalendarDate): DayRange {
  return a.compare(b) <= 0 ? { start: a, end: b } : { start: b, end: a };
}

/**
 * Presses a day. The first press starts a draft; the second ends it and gives the range.
 * `range` is `null` while the range is still half picked.
 */
export function pressDay(draft: Draft | null, day: CalendarDate): { draft: Draft | null; range: DayRange | null } {
  if (!draft) return { draft: { anchor: day, hover: day }, range: null };
  return { draft: null, range: orderDays(draft.anchor, day) };
}

/** Moves the free end of a draft to `day`. Without a draft there is nothing to move. */
export function hoverDay(draft: Draft | null, day: CalendarDate): Draft | null {
  if (!draft || draft.hover.compare(day) === 0) return draft;
  return { anchor: draft.anchor, hover: day };
}

/** The range to paint: the draft while one is open, else the range picked. */
export function shownRange(draft: Draft | null, picked: DayRange | null): DayRange | null {
  return draft ? orderDays(draft.anchor, draft.hover) : picked;
}

/** How a day sits in a range: `null` outside it, else whether it is the start or the end (or both for one day). */
export function paintDay(day: CalendarDate, range: DayRange | null): DayPaint | null {
  if (!range || day.compare(range.start) < 0 || day.compare(range.end) > 0) return null;
  return { isStart: day.compare(range.start) === 0, isEnd: day.compare(range.end) === 0 };
}

function monthIndex(day: CalendarDate): number {
  return day.year * day.calendar.getMonthsInYear(day) + day.month;
}

/** A key that is equal for equal ranges, so a change of range can be told from a rerender. */
export function rangeKey(range: DayRange | null): string {
  return range ? `${range.start.toString()}/${range.end.toString()}` : '';
}

/** The calendars open on the month of the range start, and the month of its end or else the one after. */
export function initialViews(picked: DayRange | null, fallback: CalendarDate): Views {
  const first = picked?.start ?? fallback;
  const following = first.add({ months: 1 });
  const end = picked?.end;
  return { first, second: end && monthIndex(end) > monthIndex(first) ? end : following };
}

/**
 * Moves one calendar to `day`. The calendars are independent, bar one rule: the first stays before the second, so a
 * calendar that reaches the month of the other pushes it one month on.
 */
export function moveView(views: Views, side: ViewSide, day: CalendarDate): Views {
  if (side === 'first') {
    const second = monthIndex(views.second) > monthIndex(day) ? views.second : day.add({ months: 1 });
    return { first: day, second };
  }
  const first = monthIndex(views.first) < monthIndex(day) ? views.first : day.subtract({ months: 1 });
  return { first, second: day };
}

type RangeGroupContextValue = {
  readonly range: DayRange | null;
  readonly onDayEnter: (day: CalendarDate) => void;
};

const RangeGroupContext = createContext<RangeGroupContextValue | null>(null);

/**
 * Two calendars that pick one range together. The first press, in either calendar, starts the range and the second
 * ends it, so the two ends can sit in different months. Each calendar has its own buttons and its own month and year
 * selects and moves on its own; the only link is that the first stays before the second. `value` and `onChange` carry
 * `{ start, end }`, as in `Calendar.RangeRoot`. Inside a date range picker it takes its value from the picker.
 */
function RangeGroup(
  { className, value, defaultValue = null, onChange, ...props }: RangeGroup.Props,
): React.JSX.Element {
  const inherited = useSlottedContext(RangeCalendarContext);
  const [ownValue, setOwnValue] = useState<RangeValue<DateValue> | null>(defaultValue);
  const picked = toDayRange(value === undefined ? inherited?.value ?? ownValue : value);
  const [views, setViews] = useState(() => {
    const fallback = inherited?.defaultFocusedValue ?? today(getLocalTimeZone());
    return initialViews(picked, toCalendarDate(fallback));
  });
  const [draft, setDraft] = useState<Draft | null>(null);

  // A range that changes from outside (a preset, a typed date) ends the draft and brings the calendars to it. A range
  // this group picked is already shown, so its key is recorded and it does not move the calendars.
  const [seenKey, setSeenKey] = useState(rangeKey(picked));
  const pickedKey = rangeKey(picked);
  if (seenKey !== pickedKey) {
    setSeenKey(pickedKey);
    setDraft(null);
    setViews(initialViews(picked, toCalendarDate(inherited?.defaultFocusedValue ?? today(getLocalTimeZone()))));
  }

  const handlePress = (day: CalendarDate): void => {
    const next = pressDay(draft, day);
    setDraft(next.draft);
    if (!next.range) return;
    setSeenKey(rangeKey(next.range));
    setOwnValue(next.range);
    onChange?.(next.range);
    inherited?.onChange?.(next.range);
  };
  const handleViewChange = (side: ViewSide, day: CalendarDate): void => {
    setViews((current) => moveView(current, side, day));
  };
  const handleDayEnter = (day: CalendarDate): void => { setDraft(hoverDay(draft, day)); };

  const settings = resolveSettings(props, inherited, draft);
  return (
    <RangeGroupContext.Provider value={{ range: shownRange(draft, picked), onDayEnter: handleDayEnter }}>
      <Stack data-calendar="range-group" orientation="horizontal" align="start" gap="lg" className={className}>
        <GroupMonth side="first" view={views.first} settings={settings} onViewChange={handleViewChange} onPress={handlePress} />
        <GroupMonth side="second" view={views.second} settings={settings} onViewChange={handleViewChange} onPress={handlePress} />
      </Stack>
    </RangeGroupContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.RangeGroup.Props`
namespace RangeGroup {
  export type Props =
    & Pick<
      React.ComponentProps<typeof CalendarPrimitive>,
      'autoFocus' | 'firstDayOfWeek' | 'isDateUnavailable' | 'isDisabled' | 'isReadOnly' | 'maxValue' | 'minValue'
    >
    & {
      className?: string;
      /** The range picked, for a controlled calendar. */
      value?: RangeValue<DateValue> | null;
      /** The range picked at first, for an uncontrolled calendar. */
      defaultValue?: RangeValue<DateValue> | null;
      /** Runs with `{ start, end }` when the second end is pressed. */
      onChange?: (range: RangeValue<DateValue>) => void;
    };
}

type GroupSettings = Omit<RangeGroup.Props, 'className' | 'defaultValue' | 'onChange' | 'value'>;

/** What the group is given, else what the enclosing picker passes down; the picker's check also gets the anchor. */
function resolveUnavailable(
  own: GroupSettings,
  inherited: RangeCalendarProps<DateValue> | null | undefined,
  draft: Draft | null,
): GroupSettings['isDateUnavailable'] {
  const inheritedCheck = inherited?.isDateUnavailable;
  if (own.isDateUnavailable || !inheritedCheck) return own.isDateUnavailable;
  return (date) => inheritedCheck(date, draft?.anchor ?? null);
}

/** The settings of the calendars: what the group is given, else what the enclosing picker passes down. */
function resolveSettings(
  own: GroupSettings,
  inherited: RangeCalendarProps<DateValue> | null | undefined,
  draft: Draft | null,
): GroupSettings {
  return {
    autoFocus: own.autoFocus ?? inherited?.autoFocus,
    firstDayOfWeek: own.firstDayOfWeek ?? inherited?.firstDayOfWeek,
    isDisabled: own.isDisabled ?? inherited?.isDisabled,
    isReadOnly: own.isReadOnly ?? inherited?.isReadOnly,
    maxValue: own.maxValue ?? inherited?.maxValue,
    minValue: own.minValue ?? inherited?.minValue,
    isDateUnavailable: resolveUnavailable(own, inherited, draft),
  };
}

function toDayRange(range: RangeValue<DateValue | null> | null): DayRange | null {
  if (!range?.start || !range.end) return null;
  return { start: toCalendarDate(range.start), end: toCalendarDate(range.end) };
}

type GroupMonthProps = {
  readonly side: ViewSide;
  readonly view: CalendarDate;
  readonly settings: GroupSettings;
  readonly onViewChange: (side: ViewSide, day: CalendarDate) => void;
  readonly onPress: (day: CalendarDate) => void;
};

/** One calendar of a group: it only shows days and reports presses; the group owns the range. */
function GroupMonth({ side, view, settings, onViewChange, onPress }: GroupMonthProps): React.JSX.Element {
  return (
    <Root
      aria-label={side === 'first' ? 'Start month' : 'End month'}
      value={null}
      onChange={(day) => { onPress(toCalendarDate(day)); }}
      focusedValue={view}
      onFocusChange={(day) => { onViewChange(side, toCalendarDate(day)); }}
      {...settings}
      autoFocus={side === 'first' ? settings.autoFocus : undefined}
    >
      <Header>
        <PrevButton />
        <Stack data-calendar="month-heading" orientation="horizontal" gap="xs">
          <MonthSelect />
          <YearSelect />
        </Stack>
        <NextButton />
      </Header>
      <Grid>
        <GridHeader>{(day) => <HeaderCell>{day}</HeaderCell>}</GridHeader>
        <GridBody>{(date) => <RangeCell date={date} />}</GridBody>
      </Grid>
    </Root>
  );
}

function useRangeGroup(): RangeGroupContextValue {
  const group = useContext(RangeGroupContext);
  if (!group) throw new Error('[Calendar] A range cell must be inside Calendar.RangeGroup.');
  return group;
}

/** A day of a group: the group paints the range on it and learns when the pointer reaches it. */
function RangeCell({ date }: { date: CalendarDate }): React.JSX.Element {
  const group = useRangeGroup();
  const paint = paintDay(date, group.range);
  return (
    <Cell date={date} onHoverStart={() => { group.onDayEnter(date); }}>
      {({ formattedDate, isOutsideMonth, isFocused, isPressed }) => (
        <RangeDay
          date={date}
          label={formattedDate}
          isFocused={isFocused}
          isPressed={isPressed}
          paint={isOutsideMonth ? null : paint}
        />
      )}
    </Cell>
  );
}

type RangeDayProps = {
  readonly date: CalendarDate;
  readonly label: string;
  readonly isFocused: boolean;
  readonly isPressed: boolean;
  /** How the day sits in the range, or `null` when it is not painted. */
  readonly paint: DayPaint | null;
};

/** The paint of a day. A day that takes keyboard focus ends the draft range there, as the pointer does. */
function RangeDay({ date, label, isFocused, isPressed, paint }: RangeDayProps): React.JSX.Element {
  const group = useRangeGroup();
  const enter = useEffectEvent(() => { group.onDayEnter(date); });
  useEffect(() => {
    if (isFocused) enter();
  }, [isFocused]);
  const isEnd = paint?.isStart || paint?.isEnd;
  let edge: DayEdge | undefined;
  if (paint && paint.isStart !== paint.isEnd) edge = paint.isStart ? 'start' : 'end';
  let kind: DayKind = 'plain';
  if (paint) kind = isEnd ? 'selected' : 'band';
  return <Day kind={kind} edge={edge} isPressed={isPressed}>{label}</Day>;
}

export { RangeGroup };
