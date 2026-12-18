import { Box } from '../box';

type GridColumns = 1 | (typeof Grid.COLUMN_COUNTS)[keyof typeof Grid.COLUMN_COUNTS];

type GridResponsiveColumns = {
  base?: GridColumns;
  sm?: GridColumns;
  md?: GridColumns;
  lg?: GridColumns;
};

type GridProps<Element extends React.ElementType = 'div'> = Box.Props<Element> & {
  /** Equal columns, or a count per breakpoint. */
  columns?: GridColumns | GridResponsiveColumns;
};

type GridSpan = GridColumns | 'full';

type GridResponsiveSpan = {
  base?: GridSpan;
  sm?: GridSpan;
  md?: GridSpan;
  lg?: GridSpan;
};

type GridItemProps<Element extends React.ElementType = 'div'> = Box.Props<Element> & {
  /**
   * The columns the item covers, `full` for the whole row, or a span per breakpoint. Default 1. A number must not
   * exceed the grid's column count at that breakpoint.
   */
  span?: GridSpan | GridResponsiveSpan;
};

/** Like `Box`, `Grid` types its props from the tag it renders: `<Grid<'ul'> render={<ul />}>`. */
function Grid<Element extends React.ElementType = 'div'>(props: Grid.Props<Element>): React.JSX.Element;
function Grid({ className, columns = 1, gap = 'md', ...props }: Grid.Props): React.JSX.Element {
  const responsive: GridResponsiveColumns = typeof columns === 'number' ? { base: columns } : columns;
  return (
    <Box
      gap={gap}
      data-grid="root"
      data-columns={responsive.base}
      data-columns-sm={responsive.sm}
      data-columns-md={responsive.md}
      data-columns-lg={responsive.lg}
      className={className}
      {...props}
    />
  );
}

/**
 * A child of a `Grid` that covers more than one column. It takes Box props and `render`. Do not render it as a `Grid`:
 * both use `data-grid`, so nest the grid inside it.
 */
function GridItem<Element extends React.ElementType = 'div'>(props: GridItem.Props<Element>): React.JSX.Element;
function GridItem({ span = 1, ...props }: GridItem.Props): React.JSX.Element {
  const responsive: GridResponsiveSpan = typeof span === 'object' ? span : { base: span };
  return (
    <Box
      data-grid="item"
      data-span={responsive.base}
      data-span-sm={responsive.sm}
      data-span-md={responsive.md}
      data-span-lg={responsive.lg}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- merges the `Props` type into the function
namespace GridItem {
  export type Props<Element extends React.ElementType = 'div'> = GridItemProps<Element>;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- holds the `COLUMN_COUNTS` value, not only types
namespace Grid {
  export const Item = GridItem;
  export type Span = GridSpan;
  export type ResponsiveSpan = GridResponsiveSpan;
  export type Props<Element extends React.ElementType = 'div'> = GridProps<Element>;
  export type Columns = GridColumns;
  export type ResponsiveColumns = GridResponsiveColumns;
  /** Named column counts, for example `Grid.COLUMN_COUNTS.three`. */
  export const COLUMN_COUNTS = { two: 2, three: 3, four: 4, five: 5, six: 6 } as const;
}

export { Grid };
