import type { SurfaceTone } from '../../lib/paint';
import { Text } from '../text';

type LinkButtonUnderline = 'none' | 'hover' | 'always';
type LinkButtonEmphasis = 'control-ghost' | 'control-subtle';

/** The `Text` emphasis each link emphasis rests at. */
const TEXT_EMPHASIS = { 'control-ghost': 'strong', 'control-subtle': 'subtle' } as const;

type LinkButtonProps = Omit<Text.Props<'a'>, 'tone' | 'emphasis'> & {
  /** The paint tone. Default `primary`. */
  tone?: SurfaceTone;
  /** `ghost` keeps the full text color; `ghost-subtle` rests subtle. Default `ghost`. */
  emphasis?: LinkButtonEmphasis;
  /** When the text is underlined. Default `hover`. */
  underline?: LinkButtonUnderline;
};

/**
 * A navigation link that shares `Button`'s paint but never draws a border or a background.
 * It renders an `<a>` through `Text`, so `variant` picks a font role; without it the font is the parent's.
 * Pass `render` to swap in a router link.
 *
 * Accessibility contract:
 * - content is phrasing content (text, an inline svg) with no interactive descendants;
 * - an icon-only link needs `aria-label`;
 * - set `href` for navigation;
 * - a link has no disabled state: render a `Button` or `TextButton` for a command that can be unavailable;
 * - it is inline, so a long label wraps; a link with an icon is `inline-flex`, so its label does not wrap.
 */
function LinkButton({
  tone = 'primary',
  emphasis = 'control-ghost',
  underline = 'hover',
  render,
  ...props
}: LinkButton.Props): React.JSX.Element {
  return (
    <Text<'a'>
      data-link-button="root"
      data-underline={underline}
      tone={tone}
      emphasis={TEXT_EMPHASIS[emphasis]}
      render={render ?? <a />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `LinkButton.Props` and the value types
namespace LinkButton {
  export type Props = LinkButtonProps;
  export type Underline = LinkButtonUnderline;
  export type Emphasis = LinkButtonEmphasis;
}

export { LinkButton };
