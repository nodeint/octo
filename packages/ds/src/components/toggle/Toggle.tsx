'use client';

import { Toggle as TogglePrimitive } from '@base-ui/react/toggle';

import { resolveToggleVariant, type TogglePaint } from '../../lib/action';
import { cn } from '../../lib/utils';
import { Action } from '../action/Action';

type ToggleSize = 'xs' | 'sm' | 'md' | 'lg'
/** `icon` is a square toggle that holds only a glyph. */
type ToggleShape = 'default' | 'icon'

type ToggleProps = TogglePrimitive.Props & TogglePaint & {
  size?: ToggleSize
  shape?: ToggleShape
  /** Fill the glyph while pressed. A stroke icon stays an outline. */
  fillIcon?: boolean
}

function Toggle({
  className,
  style,
  variant,
  emphasis,
  size = 'md',
  shape = 'default',
  fillIcon = false,
  render,
  ...props
}: ToggleProps): React.JSX.Element {
  return (
    <Action<'button'>
      data-slot="toggle"
      variant={resolveToggleVariant({ variant, emphasis }, 'ghost')}
      size={size}
      shape={shape}
      data-fill-icon={fillIcon ? '' : undefined}
      render={<TogglePrimitive className={cn('toggle', className)} style={style} render={render} />}
      {...props}
    />
  );
}

export { Toggle };
export type { ToggleProps, ToggleShape, ToggleSize };
