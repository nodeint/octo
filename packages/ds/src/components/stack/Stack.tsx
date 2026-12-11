import { Box, type BoxProps } from '../box/Box';

type StackAlign = 'start' | 'center' | 'end';
type StackOrientation = 'vertical' | 'horizontal';

type StackProps<Element extends React.ElementType = 'div'> = BoxProps<Element> & {
  /** The axis the children run along. Defaults to `vertical`. */
  orientation?: StackOrientation;
  /**
   * Alignment of the children along the cross axis. Defaults to `stretch` when vertical, `center` when
   * horizontal. */
  align?: StackAlign;
  /** Lets children wrap onto the next line when they do not fit. Defaults to `false`. */
  wrap?: boolean;
};

function StackRoot(
  { gap = 'xs', orientation = 'vertical', align, wrap, ...props }: StackProps,
): React.JSX.Element {
  return (
    <Box
      data-stack="root"
      data-orientation={orientation}
      data-stack-align={align}
      data-stack-wrap={wrap ? '' : undefined}
      gap={gap}
      {...props}
    />
  );
}

/**
 * Like `Box`, `Stack` types its props from the tag it renders:
 * `<Stack<'fieldset'> render={<fieldset />} disabled>`.
 */
type StackComponent = <Element extends React.ElementType = 'div'>(props: StackProps<Element>) => React.JSX.Element;

const Stack = StackRoot as StackComponent;

export { Stack };
export type { StackAlign, StackOrientation, StackProps };
