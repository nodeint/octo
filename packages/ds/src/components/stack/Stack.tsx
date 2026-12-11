import { Box } from '../box';

type StackAlign = 'start' | 'center' | 'end';
type StackOrientation = 'vertical' | 'horizontal';

type StackProps<Element extends React.ElementType = 'div'> = Box.Props<Element> & {
  /** The axis the children run along. Defaults to `vertical`. */
  orientation?: StackOrientation;
  /**
   * Alignment of the children along the cross axis. Defaults to `stretch` when vertical, `center` when
   * horizontal. */
  align?: StackAlign;
  /** Lets children wrap onto the next line when they do not fit. Defaults to `false`. */
  wrap?: boolean;
};

/**
 * Like `Box`, `Stack` types its props from the tag it renders:
 * `<Stack<'fieldset'> render={<fieldset />} disabled>`.
 */
function Stack<Element extends React.ElementType = 'div'>(props: Stack.Props<Element>): React.JSX.Element;
function Stack(
  { gap = 'xs', orientation = 'vertical', align, wrap, ...props }: Stack.Props,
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

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Stack.Props`
namespace Stack {
  export type Props<Element extends React.ElementType = 'div'> = StackProps<Element>;
  export type Align = StackAlign;
  export type Orientation = StackOrientation;
}

export { Stack };
