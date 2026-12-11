import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { paintName, type SurfaceTone } from '../../lib/paint';

type LinkButtonUnderline = 'none' | 'hover' | 'always';
type LinkButtonEmphasis = 'ghost' | 'ghost-subtle';

type LinkButtonProps = useRender.ComponentProps<'a'> & {
  /** The paint tone. Default `primary`. */
  tone?: SurfaceTone;
  /** `ghost` keeps the full text color; `ghost-subtle` rests subtle. Default `ghost`. */
  emphasis?: LinkButtonEmphasis;
  /** When the text is underlined. Default `hover`. */
  underline?: LinkButtonUnderline;
};

/**
 * A navigation link that shares `Button`'s paint but never draws a border or a background.
 * It renders an `<a>`; pass `render` to swap in a router link.
 *
 * Accessibility contract:
 * - content is phrasing content (text, an inline svg) with no interactive descendants;
 * - an icon-only link needs `aria-label`;
 * - set `href` for navigation;
 * - `aria-disabled="true"` only paints the disabled state and blocks the pointer; it does not stop
 *   Enter from following the link;
 * - it is meant for short labels: a link is `inline-flex`, so its label does not wrap.
 */
function LinkButton({
  tone = 'primary',
  emphasis = 'ghost',
  underline = 'hover',
  render,
  ...props
}: LinkButton.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'a',
    props: mergeProps<'a'>({}, props),
    state: {
      'link-button': 'root',
      'paint': paintName({ tone, emphasis }),
      underline,
    },
    render,
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `LinkButton.Props` and the value types
namespace LinkButton {
  export type Props = LinkButtonProps;
  export type Underline = LinkButtonUnderline;
  export type Emphasis = LinkButtonEmphasis;
}

export { LinkButton };
