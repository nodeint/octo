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

type SkeletonProps = OmitFromUnion<Box.Props, 'children'> & {
  /** The silhouette. Default `rect`. */
  shape?: SkeletonShape;
  /**
   * As tall as a control of this size. Omitted, `rect` takes the height its parent or `style` gives it and `text`
   * the height of its font. A `circle` takes its diameter from it.
   * It sets no width: a block fills its row, and a flex or grid child takes the width `style` gives it.
   */
  size?: SkeletonSize;
};

const SHAPE_RADIUS = { rect: 'sm', text: 'xs', circle: undefined } as const;

/**
 * A pulsing placeholder for content that is still loading. It is hidden from assistive technology; mark the region
 * that loads with `aria-busy="true"` so the wait is announced once. The pulse stops under `prefers-reduced-motion`.
 * For a paragraph, put several `shape="text"` skeletons in a `Stack`.
 */
function Skeleton({ className, shape = 'rect', size, ...props }: Skeleton.Props): React.JSX.Element {
  const isUnpainted = props.tone === undefined && props.variant === undefined;
  const painted = isUnpainted ? { ...props, variant: 'secondary' as const } : props;
  return (
    <Box
      data-skeleton="root"
      data-shape={shape}
      data-size={size}
      aria-hidden="true"
      radius={SHAPE_RADIUS[shape]}
      className={className}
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
