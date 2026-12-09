import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { toBoxState } from '../../lib/box-state';
import { type ButtonPaint, paintName, resolveButtonPaint } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type { BoxBordered, BoxPaddingProps, BoxStyleProps } from '../../types';

/**
 * A size is a preset of height, inline inset, gap, radius and text step (`--action-*` in styles/recipes/action.css).
 * A height, padding, gap or radius prop wins over the part of the preset it names.
 */
type ActionSize = 'xs' | 'sm' | 'md' | 'lg';

/** A step of the action inset scale (`--action-inset-*`). */
type ActionPadding = 'xs' | 'sm' | 'md' | 'lg';

/** A step of the control gap scale (`--control-gap-*`); `0` removes the gap. */
type ActionGap = 0 | '0' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** A step of the control height scale (`--control-height-*`), or `full` for 100%. */
type ActionHeight = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * `variant` takes the paint of one button preset; `tone` with `emphasis` takes the paint of one approved pair.
 * Without either the action is `ghost`.
 */
type ActionPaint = ButtonPaint;

type ActionBaseProps<Element extends React.ElementType = 'div'> = useRender.ComponentProps<Element>
  & ActionPaint
  & BoxStyleProps
  & BoxPaddingProps<ActionPadding>
  & {
    /** The preset of height, inset, gap and radius. Without it the action takes no preset; the props below size it. */
    size?: ActionSize;
    /** The height, a step of the `--control-height-*` scale or `full`. */
    height?: ActionHeight;
    /** The space between children, a step of the `--control-gap-*` scale. */
    gap?: ActionGap;
  };

/**
 * `Element` is the tag the action renders (`div` by default). It types the native props of that tag, so
 * `<Action<'a'> render={<a />} href="/">` accepts `href`. `render` still swaps the element at run time.
 */
type ActionProps<Element extends React.ElementType = 'div'> = ActionBaseProps<Element>;

function resolveActionPaint(
  input: { variant?: ActionPaint['variant'], tone?: ActionPaint['tone'], emphasis?: ActionPaint['emphasis'] },
  bordered: BoxBordered | undefined
): { paint: string, edge: BoxBordered | undefined } {
  const resolved = resolveButtonPaint(input, 'ghost');
  return { paint: paintName(resolved), edge: bordered ?? (resolved.bordered ? true : undefined) };
}

function mergeActionProps(
  own: { className: string | undefined, edge: BoxBordered | undefined, size: ActionSize | undefined },
  props: React.ComponentProps<'div'>
): Record<string, unknown> {
  return { ...mergeProps<'div'>(
    {
      'className': cn('box', 'action', own.className),
      'data-slot': 'action',
      'data-box-scale': 'action',
      'data-action-size': own.size,
      'data-bordered': own.edge ? true : undefined,
    } as React.ComponentProps<'div'>,
    props
  ) };
}

/**
 * A `div` that a person can press, laid out like a `Box` but sized from the control and action scales:
 * padding reads `--action-inset-*`, gap `--control-gap-*`, height `--control-height-*`, radius and border width
 * `--action-*`. It takes the `action` recipe, so it has the hover, pressed, focus and disabled paint of a button.
 *
 * Accessibility contract: a `div` is neither focusable nor announced as pressable. The caller gives it
 * `role`, `tabIndex` and the key handlers, or swaps the element with `render` (`<Action render={<a href />} />`).
 * Disable it with `aria-disabled`.
 */
function ActionRoot({
  variant,
  tone,
  emphasis,
  size,
  bleed,
  height,
  radius,
  radiusTop,
  radiusBottom,
  radiusStart,
  radiusEnd,
  radiusTopStart,
  radiusTopEnd,
  radiusBottomStart,
  radiusBottomEnd,
  shadow,
  z,
  position,
  overflow,
  overflowX,
  overflowY,
  flex,
  gap,
  p,
  px,
  py,
  pt,
  pb,
  ps,
  pe,
  bordered,
  borderWidth,
  borderType,
  className,
  render,
  ...props
}: ActionProps): React.JSX.Element {
  const { paint, edge } = resolveActionPaint({ variant, tone, emphasis }, bordered);
  return useRender({
    defaultTagName: 'div',
    props: mergeActionProps({ className, edge, size }, props),
    state: toBoxState({
      paint,
      edge,
      bleed,
      height,
      radius,
      radiusTop,
      radiusBottom,
      radiusStart,
      radiusEnd,
      radiusTopStart,
      radiusTopEnd,
      radiusBottomStart,
      radiusBottomEnd,
      shadow,
      z,
      position,
      overflow,
      overflowX,
      overflowY,
      flex,
      gap,
      p,
      px,
      py,
      pt,
      pb,
      ps,
      pe,
      borderWidth,
      borderType,
    }),
    render,
  });
}

/**
 * `Action` types its props from the tag it renders. The implementation cannot narrow that,
 * so the signature is declared here.
 */
type ActionComponent = <Element extends React.ElementType = 'div'>(props: ActionProps<Element>) => React.JSX.Element;

const Action = ActionRoot as ActionComponent;

export { Action };
export type { ActionGap, ActionHeight, ActionPadding, ActionPaint, ActionProps, ActionSize };
