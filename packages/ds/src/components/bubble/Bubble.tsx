import { createContext, use } from 'react';

import type { OmitFromUnion, SurfaceEmphasis, SurfacePaint, SurfaceTone } from '../../lib/paint';
import { resolveSurfacePaint } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type { StackProps } from '../stack/Stack';
import { Stack } from '../stack/Stack';

type BubbleAlign = 'start' | 'end'

/** The paint of the bubble: a surface `variant`, or a `tone` with an `emphasis`. Default `variant="primary"`. */
type BubbleProps = React.ComponentProps<'div'> & SurfacePaint & {
  /** Which inline edge of the row the bubble sits on. */
  align?: BubbleAlign
}

/** The paint is set on `Bubble` and painted by its `BubbleContent`. */
type BubbleContentProps = OmitFromUnion<StackProps, 'variant' | 'tone' | 'emphasis' | 'gap'>

type BubblePaint = { tone: SurfaceTone, emphasis: SurfaceEmphasis, bordered: boolean }

const BubblePaintContext = createContext<BubblePaint>(resolveSurfacePaint({}, 'primary'));

function Bubble({
  className,
  variant,
  tone,
  emphasis,
  align = 'start',
  ...props
}: BubbleProps): React.JSX.Element {
  const paint = resolveSurfacePaint({ variant, tone, emphasis }, 'primary');

  return (
    <BubblePaintContext value={paint}>
      <Stack
        data-slot="bubble"
        data-align={align}
        gap="xs"
        className={cn('bubble', className)}
        {...props}
      />
    </BubblePaintContext>
  );
}

function BubbleContent({ className, ...props }: BubbleContentProps): React.JSX.Element {
  const paint = use(BubblePaintContext);

  return (
    <Stack
      data-slot="bubble-content"
      gap="xs"
      px="lg"
      py="md"
      radius="md"
      className={cn('bubble-content', className)}
      tone={paint.tone}
      emphasis={paint.emphasis}
      bordered={paint.bordered}
      {...props}
    />
  );
}

/** Consecutive bubbles from one sender. Set `align` on each bubble, not on the group. */
function BubbleGroup({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return <Stack data-slot="bubble-group" gap="xs" className={cn('bubble-group', className)} {...props} />;
}

export { Bubble, BubbleContent, BubbleGroup };
export type { BubbleAlign, BubbleContentProps, BubbleProps };
