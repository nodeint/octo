'use client';

import { Toggle as TogglePrimitive } from '@base-ui/react/toggle';

import type { ActionVariant } from '../../lib/control';
import { Control } from '../control';

type ToggleSize = 'xs' | 'sm' | 'md' | 'lg'
/** `icon` is a square toggle that holds only a glyph. */
type ToggleShape = 'default' | 'icon'

/** The layout props of `Control`, except the ones a toggle owns: its paint, size, shape and render. */
type ToggleActionProps = Omit<
  Control.Action.Props<'button'>,
  'variant' | 'tone' | 'emphasis' | 'size' | 'shape' | 'render' | 'className' | 'style'
>;

type ToggleProps = TogglePrimitive.Props & ToggleActionProps & {
  /** The action preset that paints the toggle. Default `subtle`. */
  variant?: ActionVariant
  size?: ToggleSize
  shape?: ToggleShape
  /** Fill the glyph while pressed. A stroke icon stays an outline. */
  fillIcon?: boolean
}

function Toggle({
  className,
  style,
  variant = 'subtle',
  size = 'md',
  shape = 'default',
  fillIcon = false,
  render,
  // The state and behavior that Base UI owns; everything else is an `Control` prop.
  pressed,
  defaultPressed,
  onPressedChange,
  disabled,
  value,
  nativeButton,
  ...actionProps
}: Toggle.Props): React.JSX.Element {
  return (
    <TogglePrimitive
      pressed={pressed}
      defaultPressed={defaultPressed}
      onPressedChange={onPressedChange}
      disabled={disabled}
      value={value}
      nativeButton={nativeButton}
      className={className}
      style={style}
      // Only Base UI knows whether the toggle is pressed (uncontrolled or group value), so it renders the Control.
      render={(toggleProps, state) => (
        <Control.Action<'button'>
          {...actionProps}
          data-toggle="root"
          variant={variant}
          size={size}
          shape={shape}
          data-fill-icon={fillIcon ? '' : undefined}
          {...toggleProps}
          // `Control` renders a `div` without one.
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
