import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { createContext, use } from 'react';

import type { SurfaceEmphasis, SurfacePaint, SurfaceTone } from '../../lib/paint';
import { resolveSurfacePaint } from '../../lib/paint';

type Align = 'start' | 'end';

type Paint = { tone: SurfaceTone, emphasis: SurfaceEmphasis, bordered: boolean };

const PaintContext = createContext<Paint>(resolveSurfacePaint({}, 'primary'));

/** A transparent column for a `Bubble.Content` and what sits below it. It lays out as a column. */
function Root({
  className,
  variant,
  tone,
  emphasis,
  align = 'start',
  render,
  ...props
}: Root.Props): React.JSX.Element {
  const paint = resolveSurfacePaint({ variant, tone, emphasis }, 'primary');
  const element = useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>({ 'data-bubble': 'root', className } as React.ComponentProps<'div'>, props),
    render,
    state: { align },
  });

  return <PaintContext value={paint}>{element}</PaintContext>;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Bubble.Root.Props`
namespace Root {
  /** The paint of the bubble: a surface `variant`, or a `tone` with an `emphasis`. Default `variant="primary"`. */
  export type Props = useRender.ComponentProps<'div'> & SurfacePaint & {
    /** Which inline edge of the row the bubble sits on. */
    align?: Align;
  };
}

/**
 * The painted box. The paint comes from `Bubble.Root` and shows as `data-tone`, `data-emphasis` and
 * `data-bordered`; Bubble.css lays it out, so a `render` replacement keeps all of it.
 */
function Content({ className, render, ...props }: Content.Props): React.JSX.Element {
  const paint = use(PaintContext);

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        'data-bubble': 'content',
        'data-box-scale': 'surface',
        'data-box-bordered': paint.bordered ? 'all' : undefined,
        className,
      } as React.ComponentProps<'div'>,
      props
    ),
    render,
    state: { tone: paint.tone, emphasis: paint.emphasis, bordered: paint.bordered ? 'true' : undefined },
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Bubble.Content.Props`
namespace Content {
  export type Props = useRender.ComponentProps<'div'>;
}

/** Consecutive bubbles from one sender. Set `align` on each bubble, not on the group. */
function Group({ className, render, ...props }: Group.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>({ 'data-bubble': 'group', className } as React.ComponentProps<'div'>, props),
    render,
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Bubble.Group.Props`
namespace Group {
  export type Props = useRender.ComponentProps<'div'>;
}

export type { Align };
export { Content, Group, Root };
