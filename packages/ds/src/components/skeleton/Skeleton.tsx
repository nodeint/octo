import type { OmitFromUnion } from '../../lib/paint';
import { Box } from '../box';
import type { Button } from '../button';

/** The control height scale shared with `Button`, `Select` and `Toggle`. */
type SkeletonSize = Button.Size;

/**
 * `rect` is a block with the surface corner. `text` is a line as tall as the font size it sits in, with a small corner.
 * `circle` is round and as wide as it is tall, for an avatar.
 */
type SkeletonShape = 'rect' | 'text' | 'circle';

type SkeletonBlockProps = {
  /** The silhouette. Default `rect`. */
  shape?: SkeletonShape;
  /**
   * As tall as a control of this size. Omitted, `rect` takes the height its parent or `style` gives it and `text`
   * the height of its font. A `circle` takes its diameter from it.
   * It sets no width: a block fills its row, and a flex or grid child takes the width `style` gives it.
   */
  size?: SkeletonSize;
  chars?: never;
};

type SkeletonInlineProps = {
  shape: 'text';
  size?: never;
  /**
   * Stands in for a run of text about this many characters wide, inside a `Text`. It renders a `span` that takes the
   * line height and baseline of that text, and paints a bar `0.85em` tall.
   */
  chars: number;
};

type SkeletonProps = OmitFromUnion<Box.Props, 'children'> & (SkeletonBlockProps | SkeletonInlineProps);

const SHAPE_RADIUS = { rect: 'sm', text: 'xs', circle: undefined } as const;

/**
 * A pulsing placeholder for content that is still loading. It is hidden from assistive technology; mark the region
 * that loads with `aria-busy="true"` so the wait is announced once. The pulse stops under `prefers-reduced-motion`.
 * For a paragraph, put several `shape="text"` skeletons in a `Stack`; for a value inside a `Text`, pass `chars`.
 */
function Skeleton({
  className,
  shape = 'rect',
  size,
  chars,
  render,
  style,
  ...props
}: Skeleton.Props): React.JSX.Element {
  const isInline = chars !== undefined;
  const isUnpainted = props.tone === undefined && props.variant === undefined;
  const painted = isUnpainted ? { ...props, variant: 'secondary' as const } : props;
  return (
    <Box
      data-skeleton="root"
      data-shape={shape}
      data-size={size}
      data-inline={isInline || undefined}
      render={render ?? (isInline ? <span /> : undefined)}
      style={isInline ? { width: `${chars}ch`, ...style } : style}
      aria-hidden="true"
      radius={SHAPE_RADIUS[shape]}
      className={className}
      emphasis="surface-secondary"
      {...painted}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Skeleton.Props` and the value types
namespace Skeleton {
  export type Props = SkeletonProps;
  export type Shape = SkeletonShape;
  export type Size = SkeletonSize;
}

export { Skeleton };
