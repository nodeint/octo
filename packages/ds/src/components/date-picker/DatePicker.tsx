'use client';

import { useMergedRefs } from '@base-ui/utils/useMergedRefs';
import { type CalendarDate, getLocalTimeZone, toCalendarDate, today as todayIn } from '@internationalized/date';
import { createContext, useContext, useRef } from 'react';
import {
  Button as AriaButton,
  composeRenderProps,
  DateInput as InputPrimitive,
  DatePicker as DatePickerPrimitive,
  DateRangePicker as DateRangePickerPrimitive,
  DateRangePickerStateContext,
  DateSegment as SegmentPrimitive,
  type DateValue,
  Group as GroupPrimitive,
  RangeCalendarContext,
  type RangeCalendarProps,
  useSlottedContext,
} from 'react-aria-components';

import type { FieldWidth } from '../../lib/field-width';
import type { GroupFieldVariant } from '../../lib/group-paint';
import { Action } from '../action';
import { Calendar } from '../calendar';
import { Icon } from '../icon';
import { InputGroup } from '../input-group';
import { Popover } from '../popover';
import { Stack } from '../stack';
import { isActivePreset, isPresetDisabled, type PresetLimits, type PresetValue, resolvePreset } from './presets';

type Mode = 'single' | 'range';
type Variant = Exclude<GroupFieldVariant, 'secondary'>;
type Size = 'xs' | 'sm' | 'md' | 'lg';

type DatePickerContextValue = {
  readonly mode: Mode;
  readonly variant: Variant;
  readonly size: Size;
  readonly width: FieldWidth | undefined;
  /** The day a preset that moves with the date counts from. */
  readonly today: CalendarDate | undefined;
  /** The box of the field: the popup is placed against it, and a press inside it is not an outside press. */
  readonly groupRef: React.RefObject<HTMLDivElement | null>;
};

const DatePickerContext = createContext<DatePickerContextValue | null>(null);

function useDatePicker(): DatePickerContextValue {
  const context = useContext(DatePickerContext);
  if (!context) throw new Error('[DatePicker] Parts must be inside DatePicker.Root or DatePicker.RangeRoot.');
  return context;
}

type PickerState = { readonly isOpen: boolean; readonly setOpen: (isOpen: boolean) => void };

type LayoutProps = {
  /** How the field is painted. Defaults to `field`, level with `Input` and `Select`. */
  variant?: Variant;
  /** One step of the control scale. */
  size?: Size;
  /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the field fills its parent. */
  width?: FieldWidth;
};

/** Holds the popover open state of a picker: react-aria owns it, and the ds popover shows it. */
function Shell({ mode, state, children, variant = 'field', size = 'md', width, today }: LayoutProps & {
  mode: Mode;
  today?: CalendarDate;
  state: PickerState;
  children: React.ReactNode;
}): React.JSX.Element {
  const groupRef = useRef<HTMLDivElement>(null);
  return (
    <DatePickerContext.Provider value={{ mode, variant, size, width, today, groupRef }}>
      <Popover.Root
        open={state.isOpen}
        onOpenChange={(open, details) => {
          // The trigger toggles the state itself on press, so its own outside press must not close the popup first.
          const { target } = details.event;
          const isOwnPress = target instanceof Node && groupRef.current?.contains(target) === true;
          if (!open && details.reason === 'outside-press' && isOwnPress) return;
          state.setOpen(open);
        }}
      >
        {children}
      </Popover.Root>
    </DatePickerContext.Provider>
  );
}

/**
 * A date field with a calendar popup. Without `children` it renders the usual assembly: the field, the calendar
 * button, and the popup. Pass `children` to compose the parts yourself.
 *
 * Dates are `@internationalized/date` values, as in `Calendar`.
 */
function Root<Value extends DateValue>(
  { className, children, variant, size, width, ...props }: Root.Props<Value>,
): React.JSX.Element {
  return (
    <DatePickerPrimitive<Value> data-date-picker="root" {...props}>
      {composeRenderProps(children, (content, { state }) => (
        <Shell mode="single" state={state} variant={variant} size={size} width={width}>
          {content ?? <DefaultLayout mode="single" />}
        </Shell>
      ))}
    </DatePickerPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DatePicker.Root.Props`
namespace Root {
  export type Props<Value extends DateValue = DateValue> =
    & Omit<React.ComponentProps<typeof DatePickerPrimitive<Value>>, 'children' | 'className'>
    & LayoutProps
    & {
      className?: string;
      /** The parts of the picker. Without it the picker renders the usual assembly. */
      children?: React.ComponentProps<typeof DatePickerPrimitive<Value>>['children'];
    };
}

/**
 * A date picker for a span of dates: a start field and an end field, and two calendars that move on their own.
 * `value` and `onChange` carry `{ start, end }`.
 */
function RangeRoot<Value extends DateValue>(
  { className, children, variant, size, width, today, ...props }: RangeRoot.Props<Value>,
): React.JSX.Element {
  return (
    <DateRangePickerPrimitive<Value>
      data-date-picker="root"
      data-date-picker-mode="range"
      {...props}
    >
      {composeRenderProps(children, (content, { state }) => (
        <Shell mode="range" state={state} variant={variant} size={size} width={width} today={today}>
          {content ?? <DefaultLayout mode="range" />}
        </Shell>
      ))}
    </DateRangePickerPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DatePicker.RangeRoot.Props`
namespace RangeRoot {
  export type Props<Value extends DateValue = DateValue> =
    & Omit<React.ComponentProps<typeof DateRangePickerPrimitive<Value>>, 'children' | 'className'>
    & LayoutProps
    & {
      className?: string;
      /**
       * The day `DatePicker.Preset` values that are functions count from. Defaults to today in the local time zone;
       * pass it to count from the day of the server, or a fixed day in a test.
       */
      today?: CalendarDate;
      /** The parts of the picker. Without it the picker renders the usual assembly. */
      children?: React.ComponentProps<typeof DateRangePickerPrimitive<Value>>['children'];
    };
}

function DefaultLayout({ mode }: { mode: Mode }): React.JSX.Element {
  return (
    <>
      <Group>
        {mode === 'range'
          ? (
            <>
              <Input slot="start" />
              <Separator />
              <Input slot="end" />
            </>
          )
          : <Input />}
        <Trigger />
      </Group>
      <Popup />
    </>
  );
}

/** The box of the field: an `InputGroup.Root` that react-aria drives. It paints the border, the fill and the ring. */
function Group({ ref, ...props }: Group.Props): React.JSX.Element {
  const { variant, size, width, groupRef } = useDatePicker();
  return (
    <GroupPrimitive
      ref={useMergedRefs(groupRef, ref)}
      data-date-picker="group"
      render={(domProps) => <InputGroup.Root variant={variant} size={size} width={width} {...domProps} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DatePicker.Group.Props`
namespace Group {
  export type Props = Omit<React.ComponentProps<typeof GroupPrimitive>, 'className' | 'children'> & {
    className?: string;
    children?: React.ReactNode;
  };
}

/**
 * The typed date: one segment per part (day, month, year). In a range picker give each input a `slot`,
 * `start` or `end`.
 */
function Input({ children, slot }: Input.Props): React.JSX.Element {
  return (
    <InputPrimitive data-date-picker="input" slot={slot}>
      {children ?? ((segment) => <Segment segment={segment} />)}
    </InputPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DatePicker.Input.Props`
namespace Input {
  export type Props = {
    className?: string;
    /** `start` or `end` in a range picker. */
    slot?: 'start' | 'end';
    /** A function of each segment. Without it every segment renders as a `DatePicker.Segment`. */
    children?: React.ComponentProps<typeof InputPrimitive>['children'];
  };
}

function Segment({ ...props }: Segment.Props): React.JSX.Element {
  const { segment } = props;
  // A literal (the `/` between parts) is plain text; a part (day, month, year) paints like a ghost action.
  if (segment.type === 'literal') {
    return <SegmentPrimitive data-date-picker="segment" {...props} />;
  }
  return (
    <Action.Box
      variant="ghost"
      size="sm"
      px="xxs"
      render={<SegmentPrimitive data-date-picker="segment" {...props} />}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DatePicker.Segment.Props`
namespace Segment {
  export type Props = Omit<React.ComponentProps<typeof SegmentPrimitive>, 'className'> & { className?: string };
}

/** The dash between the start and end inputs of a range picker. */
function Separator({ className, children = '–', ...props }: Separator.Props): React.JSX.Element {
  return <span aria-hidden="true" data-date-picker="separator" {...props}>{children}</span>;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DatePicker.Separator.Props`
namespace Separator {
  export type Props = React.ComponentProps<'span'>;
}

/** The button that opens the calendar. react-aria names it and wires it to the popup. */
function Trigger({ className, children, ...props }: Trigger.Props): React.JSX.Element {
  return (
    <InputGroup.Addon align="inline-end" data-date-picker="addon">
      <Action.Root<'button'>
        variant="ghost"
        size="xs"
        shape="icon"
        render={<AriaButton data-date-picker="trigger" {...props} />}
      >
        {children ?? <Icon name="calendar" />}
      </Action.Root>
    </InputGroup.Addon>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DatePicker.Trigger.Props`
namespace Trigger {
  export type Props = Pick<React.ComponentProps<typeof AriaButton>, 'style'> & {
    className?: string;
    /** The icon of the button. Defaults to a calendar. */
    children?: React.ReactNode;
    'aria-label'?: string;
  };
}

/**
 * The popup that holds the calendar, placed against the field. Without `children` it holds a `Calendar.Root`, or
 * in a range picker two calendars, each with its own month and year selects.
 */
function Popup({ children }: Popup.Props): React.JSX.Element {
  const { mode, groupRef } = useDatePicker();
  return (
    <Popover.Portal>
      <Popover.Positioner anchor={groupRef} align="start">
        <Popover.Popup
          data-date-picker="popup"
          finalFocus={() => groupRef.current?.querySelector<HTMLElement>('[data-date-picker="trigger"]') ?? true}
        >
          <Popover.Content data-date-picker="content" orientation="horizontal" align="start" gap="md">
            {children ?? <DefaultCalendar mode={mode} />}
          </Popover.Content>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DatePicker.Popup.Props`
namespace Popup {
  export type Props = {
    className?: string;
    /** The calendar. Without it the popup holds the usual one. */
    children?: React.ReactNode;
  };
}

type PresetState = {
  /** The picker holds exactly the span of the preset. */
  readonly isActive: boolean;
  /** The span leaves the min and max of the picker, holds an unavailable day, or the picker is disabled. */
  readonly isDisabled: boolean;
};

type PresetOptions = {
  /** Disables the preset whatever its span. Without it a preset is disabled only when the picker cannot take it. */
  isDisabled?: boolean;
  /** Closes the popup after the span is set. Defaults to `true`. */
  closeOnSelect?: boolean;
  /** Runs with the span after it is set. */
  onSelect?: (range: { start: CalendarDate; end: CalendarDate }) => void;
};

/** The settings of the picker that bound a preset; a disabled or read only picker takes none. */
function toPresetLimits(limits: RangeCalendarProps<DateValue> | null | undefined): PresetLimits {
  if (limits?.isDisabled || limits?.isReadOnly) return { isDateUnavailable: () => true };
  const isUnavailable = limits?.isDateUnavailable;
  return {
    minValue: limits?.minValue,
    maxValue: limits?.maxValue,
    isDateUnavailable: isUnavailable ? (date) => isUnavailable(date, null) : null,
  };
}

/**
 * The state of one preset and the way to pick it, without any markup: build a button, a menu item or a select option
 * on it. Use it inside `DatePicker.RangeRoot`. `DatePicker.Preset` is the usual button built on it.
 */
function usePreset(
  value: PresetValue,
  { isDisabled = false, closeOnSelect = true, onSelect }: PresetOptions = {},
): PresetState & { readonly select: () => void } {
  const { mode, today } = useDatePicker();
  const state = useContext(DateRangePickerStateContext);
  const limits = useSlottedContext(RangeCalendarContext);
  if (mode !== 'range' || !state) throw new Error('[DatePicker] A preset must be inside DatePicker.RangeRoot.');

  const range = resolvePreset(value, today ?? toCalendarDate(todayIn(getLocalTimeZone())));
  const isUnusable = isDisabled || isPresetDisabled(range, toPresetLimits(limits));
  const select = (): void => {
    if (isUnusable) return;
    state.setValue(range);
    onSelect?.(range);
    if (closeOnSelect) state.close();
  };
  return { isActive: isActivePreset(range, state.value), isDisabled: isUnusable, select };
}

/**
 * The group of presets: quick spans such as "Last 7 days". Put it in a `DatePicker.Popup` next to the calendar, or
 * anywhere inside the picker. It lays the presets out and names the group; it holds no spans itself, so each app lists
 * its own as `DatePicker.Preset` children.
 */
function Presets({ className, orientation = 'vertical', children, ...props }: Presets.Props): React.JSX.Element {
  return (
    <Stack
      data-date-picker="presets"
      role="group"
      orientation={orientation}
      gap="xxs"
      data-orientation={orientation}
      className={className}
      {...props}
    >
      {children}
    </Stack>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DatePicker.Presets.Props`
namespace Presets {
  export type Props = {
    className?: string;
    /** `vertical` is a list beside the calendar; `horizontal` is a row of chips. Defaults to `vertical`. */
    orientation?: 'vertical' | 'horizontal';
    /** Names the group for assistive technology. */
    'aria-label'?: string;
    children?: React.ReactNode;
  };
}

/**
 * A span the operator picks with one press. `value` is the span, or a function of today for one that moves with the
 * date. Pressing it sets the range and closes the popup; it is pressed while the picker holds exactly that span.
 */
function Preset(
  { value, children, className, render, isDisabled, closeOnSelect, onSelect, ...props }: Preset.Props,
): React.JSX.Element {
  const preset = usePreset(value, { isDisabled, closeOnSelect, onSelect });
  // A plain button: react-aria's own Button would take the context of the trigger and open the popup again.
  return (
    <Action.Root<'button'>
      data-date-picker="preset"
      variant={preset.isActive ? 'secondary' : 'ghost'}
      size="sm"
      justify="flex-start"
      data-active={preset.isActive ? '' : undefined}
      render={render ?? <button type="button" />}
      disabled={preset.isDisabled}
      aria-pressed={preset.isActive}
      onClick={preset.select}
      className={className}
      {...props}
    >
      {typeof children === 'function' ? children(preset) : children}
    </Action.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DatePicker.Preset.Props`
namespace Preset {
  export type Props = PresetOptions & {
    /** The span: `{ start, end }`, or a function of today that returns it. */
    value: PresetValue;
    className?: string;
    /** The label, or a function of the state of the preset. */
    children: React.ReactNode | ((state: PresetState) => React.ReactNode);
    /** The element to render instead of the button; it gets the state, the press and the label. */
    render?: React.ReactElement;
    'aria-label'?: string;
  };
}

function DefaultCalendar({ mode }: { mode: Mode }): React.JSX.Element {
  if (mode === 'single') return <Calendar.Root />;
  return <Calendar.RangeGroup />;
}

export type { PresetOptions, PresetState, Size, Variant };
export { Group, Input, Popup, Preset, Presets, RangeRoot, Root, Segment, Separator, Trigger, usePreset };
