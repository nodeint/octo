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

// eslint-disable-next-line @typescript-eslint/no-namespace -- holds the `COLUMN_COUNTS` value, not only types
namespace Grid {
  export type Props<Element extends React.ElementType = 'div'> = GridProps<Element>;
  export type Columns = GridColumns;
  export type ResponsiveColumns = GridResponsiveColumns;
  /** Named column counts, for example `Grid.COLUMN_COUNTS.three`. */
  export const COLUMN_COUNTS = { two: 2, three: 3, four: 4, five: 5, six: 6 } as const;
}

export { Grid };
