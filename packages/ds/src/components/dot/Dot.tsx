import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { paintName, type SurfaceTone } from '../../lib/paint';

type DotTone = SurfaceTone;

type DotProps = useRender.ComponentProps<'span'> & {
  /** The color of the dot, painted solid. Default `primary`. */
  tone?: DotTone;
};

/**
 * A small filled circle, half the height of an `xs` control, that marks a status or an unread state.
 * It is decorative: it carries no text, so pair it with a label, or pass `role="img"` and `aria-label`
 * where it stands alone.
 * Use `Badge` when the mark needs text.
 */
function Dot({ className, tone = 'primary', render, ...props }: Dot.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        'className': className,
        'data-dot': 'root',
        'aria-hidden': props['aria-label'] === undefined ? true : undefined,
      } as React.ComponentProps<'span'>,
      props
    ),
    render,
    state: {
      slot: 'dot',
      paint: paintName({ tone, emphasis: 'solid' }),
    },
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dot.Props` and the value types
namespace Dot {
  export type Props = DotProps;
  export type Tone = DotTone;
}

export { Dot };
