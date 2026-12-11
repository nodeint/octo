'use client';

import { Toggle as TogglePrimitive } from '@base-ui/react/toggle';

import { resolveToggleVariant, type TogglePaint } from '../../lib/action';
import { Action } from '../action';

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
}: Toggle.Props): React.JSX.Element {
  return (
    <Action.Root<'button'>
      data-toggle="root"
      variant={resolveToggleVariant({ variant, emphasis }, 'ghost')}
      size={size}
      shape={shape}
      data-fill-icon={fillIcon ? '' : undefined}
      render={<TogglePrimitive className={className} style={style} render={render} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toggle.Props` and the prop value types
namespace Toggle {
  export type Props = ToggleProps;
  export type Size = ToggleSize;
  export type Shape = ToggleShape;
}

export { Toggle };
