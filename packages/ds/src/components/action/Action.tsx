import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import type { FlexItem } from '../../lib/flex';
import { paintName, resolveSurfacePaint, type SurfacePaint } from '../../lib/paint';
import { cn } from '../../lib/utils';

type ActionSize = 'xs' | 'sm' | 'md' | 'lg';
type ActionShape = 'default' | 'icon';

type ActionProps = useRender.ComponentProps<'button'> & SurfacePaint & {
  /**
   * The control height, inline padding, gap, radius, icon size and text step (font size and line height).
   * Default `md`.
   */
  size?: ActionSize;
  /** `icon` is a square of the control height; it needs an `aria-label`. Default `default`. */
  shape?: ActionShape;
  /** The flex item sizing of the action inside a flex container. */
  flex?: FlexItem;
  /**
   * Draws the border in the paint's border color. Without it the action follows its preset
   * (`variant="outline"` draws it); `false` removes the border a preset draws.
   */
  bordered?: boolean;
};

/**
 * A native `<button type="button">` styled only by the `action` recipe.
 *
 * Accessibility contract:
 * - content is phrasing content (text, an inline svg) with no interactive descendants;
 * - an icon-only action (`shape="icon"`) needs `aria-label`;
 * - a toggle-style action sets `aria-pressed`;
 * - it is `type="button"` by default, so it never submits a form by accident;
 * - disable it with native `disabled`. `aria-disabled` only paints the disabled state; it does not stop
 *   Enter or Space from running `onClick`.
 */
function Action({
  variant,
  tone,
  emphasis,
  size = 'md',
  shape = 'default',
  flex,
  bordered,
  className,
  render,
  ...props
}: ActionProps): React.JSX.Element {
  const paint = resolveSurfacePaint({ variant, tone, emphasis }, 'primary');
  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      { type: 'button', className: cn('action', className) },
      props
    ),
    state: {
      'slot': 'action',
      'paint': paintName(paint),
      'bordered': (bordered ?? paint.bordered) || undefined,
      'action-size': size,
      'shape': shape,
      'flex': flex,
    },
    render,
  });
}

export { Action };
export type { ActionProps, ActionShape, ActionSize };
