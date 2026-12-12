'use client';

import { type CalendarDate, DateFormatter } from '@internationalized/date';
import { useContext, useMemo } from 'react';
import { CalendarStateContext, RangeCalendarStateContext, useLocale } from 'react-aria-components';

import { Icon } from '../icon';
import { List } from '../list';
import { Select } from '../select';

/** Years listed on each side of the visible one when the calendar has no `minValue` or `maxValue`. */
const DEFAULT_YEAR_SPAN = 50;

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

export { MonthSelect, YearSelect };
