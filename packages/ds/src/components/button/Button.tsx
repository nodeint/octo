import { Button as ButtonPrimitive } from '@base-ui/react/button';

import type { FlexItem } from '../../lib/flex';
import { paintName, resolveSurfacePaint, type SurfacePaint } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type { FlexJustify } from '../flex/Flex';

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';
type ButtonShape = 'default' | 'icon';
/** `adaptive` rounds the action concentrically with the Box around it; the default. */
type ButtonRadius = 'adaptive';

type ButtonProps = ButtonPrimitive.Props & SurfacePaint & {
  /**
   * The control height, inline padding, gap, radius, icon size and text step (font size and line height).
   * Default `md`.
   */
  size?: ButtonSize;
  /** `icon` is a square of the control height; it needs an `aria-label`. Default `default`. */
  shape?: ButtonShape;
  radius?: ButtonRadius;
  /** The flex item sizing of the action inside a flex container. */
  flex?: FlexItem;
  /** Aligns the contents along the main axis. Defaults to center. */
  justify?: FlexJustify;
  /**
   * Draws the border in the paint's border color. Without it the action follows its preset
   * (`variant="outline"` draws it); `false` removes the border a preset draws.
   */
  bordered?: boolean;
};

/**
 * A native `<button type="button">` styled only by the `button` recipe.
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
  variant,
  tone,
  emphasis,
  size = 'md',
  shape = 'default',
  radius,
  flex,
  justify,
  bordered,
  className,
  render,
  ...props
}: ButtonProps): React.JSX.Element {
  const paint = resolveSurfacePaint({ variant, tone, emphasis }, 'primary');
  return (
    <ButtonPrimitive
      data-slot="button"
      data-action-justify={justify}
      {...props}
      data-paint={paintName(paint)}
      data-bordered={(bordered ?? paint.bordered) || undefined}
      data-action-size={size}
      data-shape={shape}
      data-action-radius={radius}
      data-flex={flex}
      className={cn('action', className)}
      render={render}
    />
  );
}

export { Button };
export type { ButtonProps, ButtonRadius, ButtonShape, ButtonSize };
