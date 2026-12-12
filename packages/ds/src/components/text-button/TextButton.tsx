import { Button as ButtonPrimitive } from '@base-ui/react/button';

import { type ActionEmphasis, type ActionTone } from '../../lib/action';
import type { SurfaceTone } from '../../lib/paint';
import { Action } from '../action';
import type { Box } from '../box';
import type { Button } from '../button';
import type { Flex } from '../flex';

type TextButtonUnderline = 'none' | 'hover' | 'always';
type TextButtonEmphasis = 'ghost' | 'ghost-subtle';
/** The presets that stay distinct with no fill and no border; `Button`'s `outline` and `secondary` read as `ghost`. */
type TextButtonVariant = 'default' | 'ghost' | 'muted' | 'destructive' | 'info' | 'success' | 'warning';

const TEXT_BUTTON_PRESETS: Record<TextButtonVariant, { tone: SurfaceTone, emphasis: TextButtonEmphasis }> = {
  default: { tone: 'primary', emphasis: 'ghost' },
  ghost: { tone: 'base', emphasis: 'ghost' },
  muted: { tone: 'base', emphasis: 'ghost-subtle' },
  destructive: { tone: 'destructive', emphasis: 'ghost' },
  info: { tone: 'info', emphasis: 'ghost' },
  success: { tone: 'success', emphasis: 'ghost' },
  warning: { tone: 'warning', emphasis: 'ghost' },
};

type TextButtonPaint = {
  /** A preset name, as on `Button`. Default `default`. */
  variant?: TextButtonVariant;
  tone?: ActionTone;
  emphasis?: ActionEmphasis;
};

type TextButtonProps = ButtonPrimitive.Props & TextButtonPaint & {
  /** When the text is underlined. Default `none`. */
  underline?: TextButtonUnderline;
  /**
   * The gap, icon size, radius and text step (font size and line height) of the `Button` size set. It adds no
   * height and no padding. Without it the button sets no font and inherits the parent's.
   */
  size?: Button.Size;
  /** Aligns the contents along the main axis. Default `flex-start`. */
  justify?: Flex.Justify;
  /** The width, a step of the `--surface-w-*` scale or `full`. Without it the button is as wide as its content. */
  width?: Box.Width;
};

/**
 * A native `<button type="button">` that shares `Button`'s paint but never draws a border or a background.
 *
 * Accessibility contract:
 * - content is phrasing content (text, an inline svg) with no interactive descendants;
 * - an icon-only action needs `aria-label`;
 * - disable it with native `disabled`. `aria-disabled` only paints the disabled state; it does not stop
 *   Enter or Space from running `onClick`;
 * - for navigation pass `render={<a href="..." />}` (or a router link) together with `nativeButton={false}`.
 *   Base UI then adds `role="button"` to the element, so pass `role="link"` to keep the link role;
 * - it is meant for short labels: it is `inline-flex`, so its label does not wrap.
 */
function TextButton({
  variant = 'default',
  tone,
  emphasis,
  underline = 'none',
  size = 'md',
  justify = 'flex-start',
  width,
  className,
  style,
  render,
  ...props
}: TextButton.Props): React.JSX.Element {
  const paint = tone === undefined && emphasis === undefined
    ? TEXT_BUTTON_PRESETS[variant]
    : { tone: tone ?? 'primary', emphasis: emphasis ?? 'ghost' };
  return (
    <Action.Root<'button'>
      data-text-button="root"
      tone={paint.tone}
      emphasis={paint.emphasis}
      shape="text"
      size={size}
      justify={justify}
      width={width}
      underline={underline}
      render={<ButtonPrimitive className={className} style={style} render={render} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `TextButton.Props` and the value types
namespace TextButton {
  export type Props = TextButtonProps;
  export type Underline = TextButtonUnderline;
  export type Emphasis = TextButtonEmphasis;
  export type Variant = TextButtonVariant;
}

export { TextButton };
