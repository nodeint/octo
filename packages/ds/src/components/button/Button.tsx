import { Button as ButtonPrimitive } from '@base-ui/react/button';

import type { ApprovedActionPaint } from '../../lib/action';
import { Action } from '../action';

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';
type ButtonShape = 'default' | 'icon';
/**
 * `adaptive` rounds the action concentrically with the Box around it; the default.
 * `pill` rounds the ends fully; an icon action is a circle.
 */
type ButtonRadius = 'adaptive' | 'pill';

/** The layout props of `Action`, except the ones a button owns: its paint, size, shape, radius and border. */
type ButtonActionProps = Omit<
  Action.Root.Props<'button'>,
  'variant' | 'tone' | 'emphasis' | 'material' | 'size' | 'shape' | 'radius' | 'bordered' | 'render' | 'className' | 'style'
>;

type ButtonProps = ButtonPrimitive.Props & ApprovedActionPaint & ButtonActionProps & {
  /**
   * The control height, inline padding, gap, radius, icon size and text step (font size and line height).
   * Default `md`.
   */
  size?: ButtonSize;
  /** `icon` is a square of the control height; it needs an `aria-label`. Default `default`. */
  shape?: ButtonShape;
  radius?: ButtonRadius;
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
