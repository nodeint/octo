import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { resolveSurfacePaint, type SurfacePaint, type SurfaceVariant } from '../../lib/paint';

type BadgeVariant = SurfaceVariant;

/** Control-h steps only: xs → control-xs · sm → control-sm · md → control-md · lg → control-lg. */
type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';

type BadgeProps = useRender.ComponentProps<'span'> & SurfacePaint & {
  /** Default `sm` (compact status chrome). Use `md` to align with control-md rows. */
  size?: BadgeSize;
  /** Draws the paint's border. Unset follows the paint: only `variant="outline"` draws one. */
  bordered?: boolean;
};

function Badge({
  className,
  variant,
  tone,
  emphasis,
  material,
  size = 'xs',
  bordered,
  render,
  ...props
}: Badge.Props): React.JSX.Element {
  const paint = resolveSurfacePaint({ variant, tone, emphasis, material }, 'outline');
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        'className': className,
        'data-badge': 'root',
      } as React.ComponentProps<'span'>,
      props
    ),
    render,
    // Base UI maps state keys → data-* (data-size, data-tone, data-emphasis)
    state: {
      slot: 'badge',
      size,
      tone: paint.tone,
      emphasis: paint.emphasis,
      material: paint.material,
      bordered: (bordered ?? paint.bordered) || undefined,
    },
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Badge.Props` and the value types
namespace Badge {
  export type Props = BadgeProps;
  export type Size = BadgeSize;
  export type Variant = BadgeVariant;
}

export { Badge };
