'use client';

import { Button as AriaButton, CalendarCell as CellPrimitive, CalendarGrid as GridPrimitive, CalendarGridBody as GridBodyPrimitive, CalendarGridHeader as GridHeaderPrimitive, CalendarHeaderCell as HeaderCellPrimitive, Heading as HeadingPrimitive } from 'react-aria-components';

import { Action } from '../action';
import { Icon } from '../icon';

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

export { Cell, Grid, GridBody, GridHeader, Header, HeaderCell, Heading, NextButton, PrevButton };
