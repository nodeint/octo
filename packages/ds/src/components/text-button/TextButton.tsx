import { Button as ButtonPrimitive } from '@base-ui/react/button';

import { paintName, type SurfaceTone } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type { ButtonSize } from '../button/Button';
import type { FlexJustify } from '../flex/Flex';

type TextButtonUnderline = 'none' | 'hover' | 'always';
type TextButtonEmphasis = 'ghost' | 'ghost-subtle';
/** The presets that stay distinct once there is no fill and no border; `Button`'s `outline` and `secondary` read as `ghost`. */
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

type TextButtonPaint =
  | {
    /** A preset name, as on `Button`. Default `default`. */
    variant?: TextButtonVariant;
    tone?: never;
    emphasis?: never;
  }
  | {
    variant?: never;
    /** The paint tone. Default `primary`. */
    tone?: SurfaceTone;
    /** `ghost` keeps the full text color; `ghost-subtle` rests subtle. Default `ghost`. */
    emphasis?: TextButtonEmphasis;
  };

type TextButtonProps = ButtonPrimitive.Props & TextButtonPaint & {
  /** When the text is underlined. Default `none`. */
  underline?: TextButtonUnderline;
  /**
   * The gap, icon size, radius and text step (font size and line height) of the `Button` size set. It adds no
   * height and no padding. Without it the button sets no font and inherits the parent's.
   */
  size?: ButtonSize;
  /** Aligns the contents along the main axis. Default `flex-start`. */
  justify?: FlexJustify;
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
  variant,
  tone,
  emphasis,
  underline = 'none',
  size = 'md',
  justify = 'flex-start',
  className,
  ...props
}: TextButtonProps): React.JSX.Element {
  const paint = tone === undefined && emphasis === undefined
    ? TEXT_BUTTON_PRESETS[variant ?? 'default']
    : { tone: tone ?? 'primary', emphasis: emphasis ?? 'ghost' };
  return (
    <ButtonPrimitive
      data-slot="text-button"
      {...props}
      data-paint={paintName(paint)}
      data-shape="text"
      data-underline={underline}
      data-action-size={size}
      data-action-justify={justify}
      className={cn('action', className)}
    />
  );
}

export { TextButton };
export type { TextButtonEmphasis, TextButtonProps, TextButtonUnderline, TextButtonVariant };
