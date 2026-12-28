import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { paintName, type SurfaceTone } from '../../lib/paint';
import type { TextAlignment } from '../../types';

type TextRole =
  | 'display'
  | 'title-lg'
  | 'title-md'
  | 'title-sm'
  | 'subtitle'
  | 'body-lg'
  | 'body'
  | 'body-sm'
  | 'label'
  | 'action'
  | 'action-sm'
  | 'label-sm'
  | 'description'
  | 'caption'
  | 'code'
  | 'field';

/** How strong the text color is within its tone: `strong` is the main text color. */
type TextEmphasis = 'strong' | 'subtle' | 'muted';

/** The emphasis a role sets when the caller passes none. Roles not listed keep the tone's `strong` level. */
const VARIANT_EMPHASIS: Partial<Record<TextRole, TextEmphasis>> = {
  'label-sm': 'muted',
  'description': 'subtle',
  'caption': 'subtle',
};

/** A step of the leading scale (`--leading-*`): 1, 1.25, 1.375, 1.5 and 1.625 in that order. */
type TextLineHeight = 'none' | 'tight' | 'snug' | 'normal' | 'relaxed';

type TextOverflow = 'truncate' | 'clamp-1' | 'clamp-2' | 'clamp-3' | 'break' | 'pre' | 'no-wrap';

/**
 * Renders a `span` by default. Pass `render` with `<p />`, `<h1 />`…`<h6 />`, `<label />` or `<code />`
 * when the meaning needs it. `Element` is the tag the text renders and types its native props, so
 * `<Text<'label'> render={<label />} htmlFor="id">` accepts `htmlFor`.
 */
type TextProps<Element extends React.ElementType = 'span'> = useRender.ComponentProps<Element> & {
  /** The text role: size, weight, leading, family, and color come from it. Left unset, the text inherits. */
  variant?: TextRole;
  align?: TextAlignment;
  /**
   * The color family of the text. Left unset, the text inherits its color.
   * Without `emphasis` the text takes the tone's `strong` level.
   */
  tone?: SurfaceTone;
  /** The color level within the tone. */
  emphasis?: TextEmphasis;
  /** The line height step. Left unset, the text keeps the leading of its role. */
  lineHeight?: TextLineHeight;
  /** How long text behaves when it does not fit. */
  overflow?: TextOverflow;
  italic?: boolean;
  /** Tabular figures for columns of numbers. */
  numeric?: boolean;
};

function Text<Element extends React.ElementType = 'span'>(props: Text.Props<Element>): React.JSX.Element;
function Text({
  className,
  variant,
  align,
  tone,
  emphasis,
  lineHeight,
  overflow,
  italic = false,
  numeric = false,
  render,
  ...props
}: Text.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        'className': className,
        'data-text': 'root',
        'data-emphasis': emphasis ?? (variant === undefined ? undefined : VARIANT_EMPHASIS[variant]),
        'data-line-height': lineHeight,
        'data-paint': tone === undefined ? undefined : paintName({ tone, emphasis: 'ghost' }),
      } as React.ComponentProps<'span'>,
      props,
    ),
    state: { slot: 'text', variant, align, tone, overflow, italic, numeric },
    render,
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Text.Props` and the prop value types
namespace Text {
  export type Props<Element extends React.ElementType = 'span'> = TextProps<Element>;
  export type Role = TextRole;
  export type Align = TextAlignment;
  export type Emphasis = TextEmphasis;
  export type LineHeight = TextLineHeight;
  export type Overflow = TextOverflow;
}

export { Text };
