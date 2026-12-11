import * as React from 'react';

import { Box } from '../box';

type Direction = 'row' | 'column' | 'row-reverse' | 'column-reverse'
type Align = 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline'
type Justify =
  | 'flex-start'
  | 'center'
  | 'flex-end'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'
type Wrap = 'nowrap' | 'wrap' | 'wrap-reverse'

type RootProps<Element extends React.ElementType = 'div'> = Box.Props<Element> & {
  /** The main axis. Defaults to `row`. */
  direction?: Direction
  /** Alignment of the children along the cross axis. */
  align?: Align
  /** Alignment of the children along the main axis. */
  justify?: Justify
  /** Whether the children wrap when they overflow. */
  wrap?: Wrap
  /** `flex-basis` of the container itself, as any CSS length. */
  basis?: React.CSSProperties['flexBasis']
  /** `flex-grow` of the container itself, when it is a flex item. */
  grow?: React.CSSProperties['flexGrow']
  /** `flex-shrink` of the container itself, when it is a flex item. */
  shrink?: React.CSSProperties['flexShrink']
  /** Render `inline-flex` instead of `flex`. */
  inline?: boolean
}

/** Like `Box`, `Flex` types its props from the tag it renders: `<Flex.Root<'ul'> render={<ul />}>`. */
function Root<Element extends React.ElementType = 'div'>(props: Root.Props<Element>): React.JSX.Element;
function Root({
  className,
  style,
  direction,
  align,
  justify,
  wrap,
  basis,
  grow,
  shrink,
  inline,
  ...props
}: Root.Props): React.JSX.Element {
  return (
    <Box
      data-layout="flex"
      data-flex-direction={direction}
      data-flex-align={align}
      data-flex-justify={justify}
      data-flex-wrap={wrap}
      data-flex-inline={inline ? '' : undefined}
      className={className}
      style={{ flexBasis: basis, flexGrow: grow, flexShrink: shrink, ...style }}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Flex.Root.Props`
namespace Root {
  export type Props<Element extends React.ElementType = 'div'> = RootProps<Element>;
}

/** Flexible space between flex items: it grows to fill what is left and pushes its siblings apart. */
function Spacer({ className, ...props }: Spacer.Props): React.JSX.Element {
  return (
    <div
      aria-hidden="true"
      data-layout="spacer"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Flex.Spacer.Props`
namespace Spacer {
  export type Props = React.ComponentProps<'div'>;
}

export { Root, Spacer };
export type { Align, Direction, Justify, Wrap };
