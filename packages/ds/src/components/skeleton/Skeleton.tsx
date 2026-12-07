import type { OmitFromUnion } from '../../lib/paint';
import { cn } from '../../lib/utils';
import { Box, type BoxProps } from '../box/Box';
import type { ButtonSize } from '../button/Button';
import { Stack, type StackProps } from '../stack/Stack';

/** The control height scale shared with `Button`, `Select` and `Toggle`. */
type SkeletonSize = ButtonSize;

/**
 * `rect` is a block with the surface corner. `text` is a line as tall as the font size it sits in, with a small corner.
 * `circle` is round and as wide as it is tall, for an avatar.
 */
type SkeletonShape = 'rect' | 'text' | 'circle';

type SkeletonProps = OmitFromUnion<BoxProps, 'children'> & {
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
 */
function Skeleton({ className, shape = 'rect', size, ...props }: SkeletonProps): React.JSX.Element {
  const isUnpainted = props.tone === undefined && props.variant === undefined;
  const painted = isUnpainted ? { ...props, variant: 'secondary' as const } : props;
  return (
    <Box
      data-slot="skeleton"
      data-shape={shape}
      data-size={size}
      aria-hidden="true"
      radius={SHAPE_RADIUS[shape]}
      className={cn('skeleton', className)}
      {...painted}
    />
  );
}

type SkeletonTextProps = OmitFromUnion<StackProps, 'children' | 'orientation' | 'align' | 'wrap'> & {
  /** How many lines. The last one is shorter. Default 3. */
  lines?: number;
};

/** A paragraph of `text` skeleton lines. The last line is three quarters wide, unless there is only one. */
function SkeletonText({ lines = 3, gap = 'sm', ...props }: SkeletonTextProps): React.JSX.Element {
  return (
    <Stack data-slot="skeleton-text" gap={gap} {...props}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          shape="text"
          style={index === lines - 1 && lines > 1 ? { width: '75%' } : undefined}
        />
      ))}
    </Stack>
  );
}

export { Skeleton, SkeletonText };
export type { SkeletonProps, SkeletonShape, SkeletonSize, SkeletonTextProps };
