'use client';

import { Toggle as TogglePrimitive } from '@base-ui/react/toggle';

import type { ActionVariant, TogglePaint } from '../../lib/action';
import { Action } from '../action';

type ToggleSize = 'xs' | 'sm' | 'md' | 'lg'
/** `icon` is a square toggle that holds only a glyph. */
type ToggleShape = 'default' | 'icon'

type ToggleProps = TogglePrimitive.Props & TogglePaint & {
  /**
   * The action preset that paints the toggle while pressed, over `variant` or `emphasis`.
   * Without it the pressed toggle keeps their preset. A `ToggleGroup` paints over it.
   */
  pressedVariant?: ActionVariant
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
  pressedVariant,
  size = 'md',
  shape = 'default',
  fillIcon = false,
  render,
  ...props
}: Toggle.Props): React.JSX.Element {
  return (
    <TogglePrimitive
      {...props}
      className={className}
      style={style}
      // Only Base UI knows whether the toggle is pressed (uncontrolled or group value), so it renders the Action.
      render={(toggleProps, state) => (
        <Action.Root<'button'>
          data-toggle="root"
          variant={(state.pressed ? pressedVariant : undefined) ?? variant ?? emphasis ?? 'subtle'}
          size={size}
          shape={shape}
          data-fill-icon={fillIcon ? '' : undefined}
          {...toggleProps}
          // `Action` renders a `div` without one.
          render={typeof render === 'function' ? (actionProps) => render(actionProps, state) : render ?? <button />}
        />
      )}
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
