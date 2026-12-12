'use client';

import { useContext } from 'react';
import { Button as AriaButton, CalendarCell as CellPrimitive, CalendarGrid as GridPrimitive, CalendarGridBody as GridBodyPrimitive, CalendarGridHeader as GridHeaderPrimitive, CalendarHeaderCell as HeaderCellPrimitive, Heading as HeadingPrimitive, RangeCalendarStateContext } from 'react-aria-components';

import { Action } from '../action';
import { Flex } from '../flex';
import { Icon } from '../icon';
import { Text } from '../text';

function Header({ className, ...props }: Header.Props): React.JSX.Element {
  return (
    <Flex.Root<'header'>
      data-calendar="header"
      render={<header />}
      align="center"
      justify="space-between"
      gap="sm"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.Header.Props`
namespace Header {
  export type Props = Omit<Flex.Root.Props<'header'>, 'render'>;
}

/** The visible month and year. It also names the grid for assistive technology. */
function Heading({ className, ...props }: Heading.Props): React.JSX.Element {
  return (
    <Text variant="label" align="center" render={<HeadingPrimitive data-calendar="heading" className={className} {...props} />} />
  );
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

function HeaderCell({ className, children, ...props }: HeaderCell.Props): React.JSX.Element {
  return (
    <HeaderCellPrimitive data-calendar="header-cell" className={className} {...props}>
      <Action.Box size="md" shape="icon" variant="ghost">
        <Text variant="label-sm" emphasis="muted">{children}</Text>
      </Action.Box>
    </HeaderCellPrimitive>
  );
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

/** How a day is painted: the strong fill, the soft band between the ends of a range, today, a dimmed day, or none. */
type DayKind = 'selected' | 'band' | 'today' | 'muted' | 'plain';

/** Which end of a range a day is. A day that is both ends, or no range, has none. */
type DayEdge = 'start' | 'end';

type DayProps = {
  children: React.ReactNode;
  kind: DayKind;
  edge?: DayEdge;
  isPressed?: boolean;
};

const DAY_PAINT = {
  selected: { variant: 'default' },
  band: { tone: 'primary', emphasis: 'solid-subtle' },
  today: { variant: 'secondary' },
  muted: { variant: 'muted' },
  plain: { variant: 'ghost' },
} as const;

/** The paint of one day, drawn by an `Action` that fills its cell. The cell keeps the focus and the press. */
function Day({ children, kind, edge, isPressed }: DayProps): React.JSX.Element {
  const isSquared = kind === 'band';
  return (
    <Action.Root<'span'>
      {...DAY_PAINT[kind]}
      render={<span data-pressed={isPressed ? '' : undefined} />}
      size="md"
      shape="icon"
      radius={isSquared ? '0' : 'md'}
      radiusEnd={edge === 'start' ? '0' : undefined}
      radiusStart={edge === 'end' ? '0' : undefined}
    >
      {children}
    </Action.Root>
  );
}

/**
 * One day. It carries `data-selected`, `data-today`, `data-outside-month`, `data-disabled`, `data-unavailable`,
 * `data-hovered`, `data-pressed` and `data-focus-visible`. Without `children` it paints the day by its state.
 */
function Cell({ className, children, ...props }: Cell.Props): React.JSX.Element {
  const isInRange = useContext(RangeCalendarStateContext) !== null;
  return (
    <CellPrimitive data-calendar="cell" className={className} {...props}>
      {(state) => {
        if (children !== undefined) return typeof children === 'function' ? children(state) : children;
        const { isSelected, isSelectionStart, isSelectionEnd, isToday, isOutsideMonth, isUnavailable } = state;
        const isBetween = isInRange && isSelected && !isSelectionStart && !isSelectionEnd;
        let kind: DayKind = 'plain';
        if (isSelected) kind = isBetween ? 'band' : 'selected';
        else if (isToday) kind = 'today';
        else if (isOutsideMonth || isUnavailable) kind = 'muted';
        let edge: DayEdge | undefined;
        if (isInRange && isSelectionStart !== isSelectionEnd) edge = isSelectionStart ? 'start' : 'end';
        return <Day kind={kind} edge={edge} isPressed={state.isPressed}>{state.formattedDate}</Day>;
      }}
    </CellPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Calendar.Cell.Props`
namespace Cell {
  export type Props = React.ComponentProps<typeof CellPrimitive>;
}

export type { DayEdge, DayKind };
export { Cell, Day, Grid, GridBody, GridHeader, Header, HeaderCell, Heading, NextButton, PrevButton };
