'use client';

import { useMergedRefs } from '@base-ui/utils/useMergedRefs';
import { createContext, useContext, useRef } from 'react';
import {
  Button as AriaButton,
  composeRenderProps,
  DateInput as InputPrimitive,
  DatePicker as DatePickerPrimitive,
  DateRangePicker as DateRangePickerPrimitive,
  DateSegment as SegmentPrimitive,
  type DateValue,
  Group as GroupPrimitive,
} from 'react-aria-components';

import type { FieldWidth } from '../../lib/field-width';
import { type GroupFieldVariant, resolveGroupPaint } from '../../lib/group-paint';
import { Action } from '../action';
import { Calendar } from '../calendar';
import { Icon } from '../icon';
import { Popover } from '../popover';

type Mode = 'single' | 'range';
type Variant = Exclude<GroupFieldVariant, 'secondary'>;
type Size = 'xs' | 'sm' | 'md' | 'lg';

type DatePickerContextValue = {
  readonly mode: Mode;
  readonly variant: Variant;
  readonly size: Size;
  readonly width: FieldWidth | undefined;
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
function Shell({ mode, state, children, variant = 'field', size = 'md', width }: LayoutProps & {
  mode: Mode;
  state: PickerState;
  children: React.ReactNode;
}): React.JSX.Element {
  const groupRef = useRef<HTMLDivElement>(null);
  return (
    <DatePickerContext.Provider value={{ mode, variant, size, width, groupRef }}>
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
    <DatePickerPrimitive<Value> data-date-picker="root" className={className} {...props}>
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
 * A date picker for a span of dates: a start field and an end field, and a calendar of two months. `value` and
 * `onChange` carry `{ start, end }`.
 */
function RangeRoot<Value extends DateValue>(
  { className, children, variant, size, width, ...props }: RangeRoot.Props<Value>,
): React.JSX.Element {
  return (
    <DateRangePickerPrimitive<Value>
      data-date-picker="root"
      data-date-picker-mode="range"
      className={className}
      {...props}
    >
      {composeRenderProps(children, (content, { state }) => (
        <Shell mode="range" state={state} variant={variant} size={size} width={width}>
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

/** The box of the field. It paints like an `InputGroup`: border, fill and one focus ring for the segment in focus. */
function Group({ className, ref, ...props }: Group.Props): React.JSX.Element {
  const { variant, size, width, groupRef } = useDatePicker();
  const paint = resolveGroupPaint(variant);
  return (
    <GroupPrimitive
      ref={useMergedRefs(groupRef, ref)}
      data-group-variant={variant}
      data-group-size={size}
      data-field-width={width}
      data-paint={paint.paint}
      data-bordered={paint.bordered ? '' : undefined}
      data-group="root"
      data-input-group="root"
      data-date-picker="group"
      className={className}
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
function Input({ className, children, slot }: Input.Props): React.JSX.Element {
  return (
    <InputPrimitive data-date-picker="input" className={className} slot={slot}>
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

function Segment({ className, ...props }: Segment.Props): React.JSX.Element {
  return <SegmentPrimitive data-date-picker="segment" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DatePicker.Segment.Props`
namespace Segment {
  export type Props = Omit<React.ComponentProps<typeof SegmentPrimitive>, 'className'> & { className?: string };
}

/** The dash between the start and end inputs of a range picker. */
function Separator({ className, children = '–', ...props }: Separator.Props): React.JSX.Element {
  return <span aria-hidden="true" data-date-picker="separator" className={className} {...props}>{children}</span>;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DatePicker.Separator.Props`
namespace Separator {
  export type Props = React.ComponentProps<'span'>;
}

/** The button that opens the calendar. react-aria names it and wires it to the popup. */
function Trigger({ className, children, ...props }: Trigger.Props): React.JSX.Element {
  return (
    <div data-input-group="addon" data-align="inline-end" data-date-picker="addon">
      <Action.Root<'button'>
        variant="ghost"
        size="xs"
        shape="icon"
        render={<AriaButton data-date-picker="trigger" className={className} {...props} />}
      >
        {children ?? <Icon name="calendar" />}
      </Action.Root>
    </div>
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
 * in a range picker a `Calendar.RangeRoot` of two months.
 */
function Popup({ className, children }: Popup.Props): React.JSX.Element {
  const { mode, groupRef } = useDatePicker();
  return (
    <Popover.Portal>
      <Popover.Positioner anchor={groupRef} align="start">
        <Popover.Popup
          data-date-picker="popup"
          className={className}
          finalFocus={() => groupRef.current?.querySelector<HTMLElement>('[role="spinbutton"]') ?? true}
        >
          <Popover.Content data-date-picker="content">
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

function DefaultCalendar({ mode }: { mode: Mode }): React.JSX.Element {
  if (mode === 'single') return <Calendar.Root />;
  return (
    <Calendar.RangeRoot visibleDuration={{ months: 2 }}>
      <Calendar.Header>
        <Calendar.PrevButton />
        <Calendar.Heading />
        <Calendar.NextButton />
      </Calendar.Header>
      <div data-date-picker="months">
        <Calendar.Grid />
        <Calendar.Grid offset={{ months: 1 }} />
      </div>
    </Calendar.RangeRoot>
  );
}

export type { Size, Variant };
export { Group, Input, Popup, RangeRoot, Root, Segment, Separator, Trigger };
