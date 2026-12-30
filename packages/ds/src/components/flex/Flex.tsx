import * as React from 'react';

import { Box } from '../box';

type FlexDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse'
type FlexAlign = 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline'
type FlexJustify =
  | 'flex-start'
  | 'center'
  | 'flex-end'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'
type FlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse'

type FlexProps<Element extends React.ElementType = 'div'> = Box.Props<Element> & {
  /** The main axis. Defaults to `row`. */
  direction?: FlexDirection
  /** Alignment of the children along the cross axis. */
  align?: FlexAlign
  /** Alignment of the children along the main axis. */
  justify?: FlexJustify
  /** Whether the children wrap when they overflow. */
  wrap?: FlexWrap
  /** `flex-basis` of the container itself, as any CSS length. */
  basis?: React.CSSProperties['flexBasis']
  /** `flex-grow` of the container itself, when it is a flex item. */
  grow?: React.CSSProperties['flexGrow']
  /** `flex-shrink` of the container itself, when it is a flex item. */
  shrink?: React.CSSProperties['flexShrink']
  /** Render `inline-flex` instead of `flex`. */
  inline?: boolean
}

/** Like `Box`, `Flex` types its props from the tag it renders: `<Flex<'ul'> render={<ul />}>`. */
function Flex<Element extends React.ElementType = 'div'>(props: Flex.Props<Element>): React.JSX.Element;
function Flex({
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
}: Flex.Props): React.JSX.Element {
  return (
    <Box
      data-flex=""
      data-box-flex-direction={direction}
      data-box-flex-align={align}
      data-box-flex-justify={justify}
      data-box-flex-wrap={wrap}
      data-box-flex-inline={inline ? '' : undefined}
      className={className}
      style={{ flexBasis: basis, flexGrow: grow, flexShrink: shrink, ...style }}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Flex.Props` and the prop value types
namespace Flex {
  export type Props<Element extends React.ElementType = 'div'> = FlexProps<Element>;
  export type Align = FlexAlign;
  export type Direction = FlexDirection;
  export type Justify = FlexJustify;
  export type Wrap = FlexWrap;
}

export { Flex };
