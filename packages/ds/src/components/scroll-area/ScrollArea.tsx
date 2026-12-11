import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area';

/** `none` keeps the scroll offset when content above the viewport changes size. */
type Anchor = 'auto' | 'none';

/** The axis that scrolls. `horizontal` sizes to its content instead of taking the free space of a column. */
type Orientation = 'vertical' | 'horizontal';

type MaxHeight = 'sm' | 'md' | 'lg' | 'xl';

/** The frame of a scrollable region. Put a `Viewport` in it, then a `Scrollbar` with its `Thumb`, and a `Corner`. */
function Root({
  className,
  render,
  orientation = 'vertical',
  autoHide = true,
  ...props
}: Root.Props): React.JSX.Element {
  return (
    <ScrollAreaPrimitive.Root
      data-scroll-area="root"
      data-orientation={orientation}
      data-auto-hide={autoHide ? undefined : 'false'}
      className={className}
      render={render ?? <div />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ScrollArea.Root.Props`
namespace Root {
  export type Props = ScrollAreaPrimitive.Root.Props & {
    /** The axis that scrolls. Match it on the `Viewport` and the `Scrollbar`. */
    orientation?: Orientation;
    /**
     * Hides the scrollbar until the user scrolls or points at it. Default `true`; `false` keeps it visible.
     * Has no effect without a `ScrollArea.Scrollbar`.
     */
    autoHide?: boolean;
  };
}

/** The element that scrolls. Its `ref` is the scrolling element. */
function Viewport({
  className,
  render,
  anchor = 'auto',
  maxHeight,
  orientation = 'vertical',
  ...props
}: Viewport.Props): React.JSX.Element {
  return (
    <ScrollAreaPrimitive.Viewport
      data-scroll-area="viewport"
      data-anchor={anchor}
      data-max-height={maxHeight}
      data-orientation={orientation}
      className={className}
      render={render ?? <div />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ScrollArea.Viewport.Props`
namespace Viewport {
  export type Props = ScrollAreaPrimitive.Viewport.Props & {
    /** How the browser reacts when content above the viewport changes size. */
    anchor?: Anchor;
    /** Caps the viewport at a step of the overlay height scale, for a list that grows inside a floating panel. */
    maxHeight?: MaxHeight;
    /** The axis that scrolls. */
    orientation?: Orientation;
  };
}

/** The track of the scrollbar. Put a `ScrollArea.Thumb` in it; render none to scroll without a scrollbar. */
function Scrollbar({
  className,
  render,
  orientation = 'vertical',
  ...props
}: Scrollbar.Props): React.JSX.Element {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-scroll-area="scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={className}
      render={render ?? <div />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ScrollArea.Scrollbar.Props`
namespace Scrollbar {
  export type Props = ScrollAreaPrimitive.Scrollbar.Props;
}

function Thumb({ className, render, ...props }: Thumb.Props): React.JSX.Element {
  return (
    <ScrollAreaPrimitive.Thumb
      data-scroll-area="thumb"
      className={className}
      render={render ?? <div />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ScrollArea.Thumb.Props`
namespace Thumb {
  export type Props = ScrollAreaPrimitive.Thumb.Props;
}

function Corner({ className, render, ...props }: Corner.Props): React.JSX.Element {
  return (
    <ScrollAreaPrimitive.Corner
      data-scroll-area="corner"
      className={className}
      render={render ?? <div />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ScrollArea.Corner.Props`
namespace Corner {
  export type Props = ScrollAreaPrimitive.Corner.Props;
}

export type { Anchor, MaxHeight, Orientation };
export { Corner, Root, Scrollbar, Thumb, Viewport };
