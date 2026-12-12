'use client';

import { type CalendarDate, DateFormatter, getLocalTimeZone, toCalendarDate, today } from '@internationalized/date';
import { createContext, useContext, useEffect, useEffectEvent, useMemo, useState } from 'react';
import {
  Button as AriaButton,
  Calendar as CalendarPrimitive,
  CalendarCell as CellPrimitive,
  CalendarGrid as GridPrimitive,
  CalendarGridBody as GridBodyPrimitive,
  CalendarGridHeader as GridHeaderPrimitive,
  CalendarHeaderCell as HeaderCellPrimitive,
  CalendarStateContext,
  composeRenderProps,
  type DateValue,
  Heading as HeadingPrimitive,
  RangeCalendar as RangeCalendarPrimitive,
  RangeCalendarContext,
  type RangeCalendarProps,
  RangeCalendarStateContext,
  type RangeValue,
  useLocale,
  useSlottedContext,
} from 'react-aria-components';

import { Action } from '../action';
import { Icon } from '../icon';
import { List } from '../list';
import { Select } from '../select';
import {
  type DayPaint,
  type DayRange,
  type Draft,
  hoverDay,
  initialViews,
  moveView,
  paintDay,
  pressDay,
  shownRange,
  type ViewSide,
} from './range-selection';

/** Years listed on each side of the visible one when the calendar has no `minValue` or `maxValue`. */
const DEFAULT_YEAR_SPAN = 50;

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
      {composeRenderProps(children, (content) => content ?? <DefaultLayout />)}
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
      {composeRenderProps(children, (content) => content ?? <DefaultLayout />)}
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

  const handlePress = (day: CalendarDate): void => {
    const next = pressDay(draft, day);
    setDraft(next.draft);
    if (!next.range) return;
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
      <div data-calendar="range-group" className={className}>
        <GroupMonth side="first" view={views.first} settings={settings} onViewChange={handleViewChange} onPress={handlePress} />
        <GroupMonth side="second" view={views.second} settings={settings} onViewChange={handleViewChange} onPress={handlePress} />
      </div>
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
        <div data-calendar="month-heading">
          <MonthSelect />
          <YearSelect />
        </div>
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
      {({ formattedDate, isOutsideMonth, isFocused }) => (
        <RangeDay date={date} label={formattedDate} isFocused={isFocused} paint={isOutsideMonth ? null : paint} />
      )}
    </Cell>
  );
}

type RangeDayProps = {
  readonly date: CalendarDate;
  readonly label: string;
  readonly isFocused: boolean;
  /** How the day sits in the range, or `null` when it is not painted. */
  readonly paint: DayPaint | null;
};

/** The paint of a day. A day that takes keyboard focus ends the draft range there, as the pointer does. */
function RangeDay({ date, label, isFocused, paint }: RangeDayProps): React.JSX.Element {
  const group = useRangeGroup();
  const enter = useEffectEvent(() => { group.onDayEnter(date); });
  useEffect(() => {
    if (isFocused) enter();
  }, [isFocused]);
  return (
    <span
      data-calendar="range-paint"
      data-in-range={paint ? '' : undefined}
      data-range-start={paint?.isStart ? '' : undefined}
      data-range-end={paint?.isEnd ? '' : undefined}
    >
      {label}
    </span>
  );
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

function Header({ className, ...props }: Header.Props): React.JSX.Element {
  return <header data-calendar="header" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.Header.Props`
namespace Header {
  export type Props = React.ComponentProps<'header'>;
}

/** The visible month and year. It also names the grid for assistive technology. */
function Heading({ className, ...props }: Heading.Props): React.JSX.Element {
  return <HeadingPrimitive data-calendar="heading" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.Heading.Props`
namespace Heading {
  export type Props = React.ComponentProps<typeof HeadingPrimitive>;
}

function PrevButton({ children, ...props }: NavButton.Props): React.JSX.Element {
  return (
    <NavButton slot="previous" {...props}>
      {children ?? <Icon name="chevron-left" />}
    </NavButton>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.PrevButton.Props`
namespace PrevButton {
  export type Props = Omit<NavButton.Props, 'slot'>;
}

function NextButton({ children, ...props }: NextButton.Props): React.JSX.Element {
  return (
    <NavButton slot="next" {...props}>
      {children ?? <Icon name="chevron-right" />}
    </NavButton>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.NextButton.Props`
namespace NextButton {
  export type Props = Omit<NavButton.Props, 'slot'>;
}

/** A ghost icon button that react-aria wires to the calendar: it moves the visible months and labels itself. */
function NavButton({ className, style, ...props }: NavButton.Props): React.JSX.Element {
  return (
    <Action.Root<'button'>
      data-calendar="nav-button"
      variant="ghost"
      size="sm"
      shape="icon"
      render={<AriaButton className={className} style={style} {...props} />}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: the props of the shared navigation button
namespace NavButton {
  export type Props = Pick<React.ComponentProps<typeof AriaButton>, 'children' | 'className' | 'slot' | 'style'>
    & { 'aria-label'?: string };
}

/** The table of days. Its head row shows the weekday names and its body renders one `Calendar.Cell` per day. */
function Grid({ className, children, ...props }: Grid.Props): React.JSX.Element {
  return (
    <GridPrimitive data-calendar="grid" className={className} {...props}>
      {children ?? (
        <>
          <GridHeader>{(day) => <HeaderCell>{day}</HeaderCell>}</GridHeader>
          <GridBody>{(date) => <Cell date={date} />}</GridBody>
        </>
      )}
    </GridPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.Grid.Props`
namespace Grid {
  /** `children` is `Calendar.GridHeader` and `Calendar.GridBody`. Without it the grid renders both. */
  export type Props = React.ComponentProps<typeof GridPrimitive>;
}

function GridHeader({ className, ...props }: GridHeader.Props): React.JSX.Element {
  return <GridHeaderPrimitive data-calendar="grid-header" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.GridHeader.Props`
namespace GridHeader {
  export type Props = React.ComponentProps<typeof GridHeaderPrimitive>;
}

function HeaderCell({ className, ...props }: HeaderCell.Props): React.JSX.Element {
  return <HeaderCellPrimitive data-calendar="header-cell" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.HeaderCell.Props`
namespace HeaderCell {
  export type Props = React.ComponentProps<typeof HeaderCellPrimitive>;
}

function GridBody({ className, ...props }: GridBody.Props): React.JSX.Element {
  return <GridBodyPrimitive data-calendar="grid-body" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.GridBody.Props`
namespace GridBody {
  export type Props = React.ComponentProps<typeof GridBodyPrimitive>;
}

/**
 * One day. It carries `data-selected`, `data-today`, `data-outside-month`, `data-disabled`, `data-unavailable`,
 * `data-hovered`, `data-pressed` and `data-focus-visible`, which the paint reads.
 */
function Cell({ className, ...props }: Cell.Props): React.JSX.Element {
  return <CellPrimitive data-calendar="cell" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.Cell.Props`
namespace Cell {
  export type Props = React.ComponentProps<typeof CellPrimitive>;
}

type PartOption = { value: number; label: string };

type PartSelectProps = {
  options: readonly PartOption[];
  value: number;
  onValueChange: (value: number) => void;
  'aria-label': string;
  part: string;
  className?: string;
};

/** A select over the numbers of one date part, shared by the month and the year. */
function PartSelect({ options, value, onValueChange, part, className, ...props }: PartSelectProps): React.JSX.Element {
  return (
    <Select.Root
      size="sm"
      items={options}
      value={value}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next);
      }}
    >
      <Select.Trigger data-calendar={part} className={className} {...props}>
        <Select.Value />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup >
            <Select.Content>
              <Select.ScrollUpArrow><Icon name="chevron-up" /></Select.ScrollUpArrow>
              <Select.List>
                {options.map((option) => (
                  <Select.Item key={option.value} value={option.value}>
                    <List.ItemContent>
                      <Select.ItemText>{option.label}</Select.ItemText>
                    </List.ItemContent>
                    <List.ItemAddon align="end">
                      <Select.ItemIndicator />
                    </List.ItemAddon>
                  </Select.Item>
                ))}
              </Select.List>
              <Select.ScrollDownArrow><Icon name="chevron-down" /></Select.ScrollDownArrow>
            </Select.Content>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

/** Every month of the year of `date`, named in `locale`. */
function monthOptions(date: CalendarDate, locale: string, timeZone: string): PartOption[] {
  const formatter = new DateFormatter(locale, { month: 'long', timeZone, calendar: date.calendar.identifier });
  const count = date.calendar.getMonthsInYear(date);
  const label = (month: number): string => formatter.format(date.set({ month }).toDate(timeZone));
  return Array.from({ length: count }, (_, index) => ({ value: index + 1, label: label(index + 1) }));
}

/** The years from `first` to `last`, written in `locale`. */
function yearOptions(
  date: CalendarDate,
  format: { locale: string; timeZone: string },
  years: { first: number; last: number },
): PartOption[] {
  const { locale, timeZone } = format;
  const { first, last } = years;
  const formatter = new DateFormatter(locale, { year: 'numeric', timeZone, calendar: date.calendar.identifier });
  const label = (year: number): string => formatter.format(date.set({ year }).toDate(timeZone));
  return Array.from({ length: Math.max(0, last - first + 1) }, (_, index) => ({
    value: first + index,
    label: label(first + index),
  }));
}

/** The state of the enclosing `Calendar.Root` or `Calendar.RangeRoot`; both expose the same focus and bounds. */
function useCalendarState(): Pick<
  NonNullable<React.ContextType<typeof CalendarStateContext>>,
  'focusedDate' | 'maxValue' | 'minValue' | 'setFocusedDate' | 'timeZone'
> {
  const single = useContext(CalendarStateContext);
  const range = useContext(RangeCalendarStateContext);
  const state = single ?? range;
  if (!state) throw new Error('Calendar.MonthSelect and Calendar.YearSelect must be inside Calendar.Root or Calendar.RangeRoot');
  return state;
}

/** Picks the month of the visible date, named in the locale. Use it in place of `Calendar.Heading`. */
function MonthSelect({ className, 'aria-label': label = 'Month' }: MonthSelect.Props): React.JSX.Element {
  const state = useCalendarState();
  const { locale } = useLocale();
  const { focusedDate, timeZone } = state;
  const options = useMemo(() => monthOptions(focusedDate, locale, timeZone), [focusedDate, locale, timeZone]);
  return (
    <PartSelect
      part="month-select"
      aria-label={label}
      className={className}
      options={options}
      value={focusedDate.month}
      onValueChange={(month) => { state.setFocusedDate(focusedDate.set({ month })); }}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.MonthSelect.Props`
namespace MonthSelect {
  export type Props = {
    className?: string;
    /** The accessible name of the select. Default `Month`. */
    'aria-label'?: string;
  };
}

/**
 * Picks the year of the visible date. It lists the years from `minValue` to `maxValue` of the calendar, or
 * 50 years either side of the visible one when a bound is missing.
 */
function YearSelect({ className, 'aria-label': label = 'Year' }: YearSelect.Props): React.JSX.Element {
  const state = useCalendarState();
  const { locale } = useLocale();
  const { focusedDate, timeZone, minValue, maxValue } = state;
  const first = minValue ? minValue.year : focusedDate.year - DEFAULT_YEAR_SPAN;
  const last = maxValue ? maxValue.year : focusedDate.year + DEFAULT_YEAR_SPAN;
  const options = useMemo(
    () => yearOptions(focusedDate, { locale, timeZone }, { first, last }),
    [focusedDate, locale, timeZone, first, last],
  );
  return (
    <PartSelect
      part="year-select"
      aria-label={label}
      className={className}
      options={options}
      value={focusedDate.year}
      onValueChange={(year) => { state.setFocusedDate(focusedDate.set({ year })); }}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.YearSelect.Props`
namespace YearSelect {
  export type Props = {
    className?: string;
    /** The accessible name of the select. Default `Year`. */
    'aria-label'?: string;
  };
}

export {
  Cell, Grid, GridBody, GridHeader, Header, HeaderCell, Heading, MonthSelect, NextButton, PrevButton, RangeGroup,
  RangeRoot, Root, YearSelect,
};
