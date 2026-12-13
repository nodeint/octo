import { Button as ButtonPrimitive } from '@base-ui/react/button';

import type { ApprovedActionPaint } from '../../lib/action';
import type { FlexItem } from '../../lib/flex';
import { Action } from '../action';
import type { Flex } from '../flex';

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';
type ButtonShape = 'default' | 'icon';
/** `adaptive` rounds the action concentrically with the Box around it; the default. */
type ButtonRadius = 'adaptive';

type ButtonProps = ButtonPrimitive.Props & ApprovedActionPaint & {
  /**
   * The control height, inline padding, gap, radius, icon size and text step (font size and line height).
   * Default `md`.
   */
  size?: ButtonSize;
  /** `icon` is a square of the control height; it needs an `aria-label`. Default `default`. */
  shape?: ButtonShape;
  radius?: ButtonRadius;
  /** Pulls the action out by its own inline padding; see `Action`. */
  flush?: Action.Flush;
  /** The flex item sizing of the action inside a flex container. */
  flex?: FlexItem;
  /** Aligns the contents along the main axis. Defaults to center. */
  justify?: Flex.Justify;
  /**
   * Draws the border in the paint's border color. Without it the action follows its preset
   * (`variant="outline"` draws it); `false` removes the border a preset draws.
   */
  bordered?: boolean;
};

/**
 * A native `<button type="button">` rendered by `Action`, so it takes the `action` recipe.
 *
 * Accessibility contract:
 * - content is phrasing content (text, an inline svg) with no interactive descendants;
 * - an icon-only action (`shape="icon"`) needs `aria-label`;
 * - a toggle-style action sets `aria-pressed`;
 * - it is `type="button"` by default, so it never submits a form by accident;
 * - disable it with native `disabled`. `aria-disabled` only paints the disabled state; it does not stop
 *   Enter or Space from running `onClick`.
 */
function Button({
  size = 'md',
  shape = 'default',
  radius,
  flush,
  flex,
  justify,
  bordered,
  className,
  style,
  render,
  ...props
}: Button.Props): React.JSX.Element {
  return (
    <Action.Root<'button'>
      data-button="root"
      size={size}
      shape={shape}
      radius={radius}
      flush={flush}
      flex={flex}
      justify={justify}
      bordered={bordered}
      render={<ButtonPrimitive className={className} style={style} render={render} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Button.Props` and the prop value types
namespace Button {
  export type Props = ButtonProps;
  export type Size = ButtonSize;
  export type Shape = ButtonShape;
  export type Radius = ButtonRadius;
  export type Flush = Action.Flush;
}

export { Button };
