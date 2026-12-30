import * as React from 'react';

import { withDefaultVariant } from '../../lib/action';
import type { FieldWidth } from '../../lib/field-width';
import { type GroupFieldVariant, resolveGroupPaint } from '../../lib/group-paint';
import type { OmitFromUnion } from '../../lib/paint';
import { Box } from '../box';
import { Button as ButtonBase } from '../button';
import { Flex } from '../flex';

type AddonAlign = 'inline-start' | 'inline-end' | 'block-start' | 'block-end'
type Variant = Exclude<GroupFieldVariant, 'secondary'>
type ButtonSize = 'xs' | 'sm' | 'md'
type Size = 'xs' | 'sm' | 'md' | 'lg'

function isClickInsideButton(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && target.closest('button') !== null;
}

function focusGroupedInput(event: React.MouseEvent<HTMLDivElement>) {
  if (isClickInsideButton(event.target)) {
    return;
  }
  event.currentTarget.parentElement?.querySelector('input')?.focus();
}

/**
 * A field with addons beside its input or textarea. The group owns the border, the fill and the focus ring.
 * It is a `Flex`, so it lays out its fields and addons in a row, and takes every `Box` prop. A `tone` or `emphasis`
 * prop replaces the paint of `variant`.
 */
function Root({
  className,
  variant = 'outline',
  size = 'md',
  width,
  ...props
}: Root.Props): React.JSX.Element {
  const paint = resolveGroupPaint(variant);
  return (
    <Flex
      role="group"
      data-input-group="root"
      data-input-group-size={size}
      data-variant={variant}
      data-field-width={width}
      tone={paint.tone}
      emphasis={paint.emphasis}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `InputGroup.Root.Props`
namespace Root {
  /** Every `Box` prop, except `variant` and `width`, which the group reads as its own. */
  export type Props = OmitFromUnion<Box.Props, 'variant' | 'width'> & {
    /**
     * Sets the border and fill of the group and the colors of its addons. Defaults to outline.
     * A direct Input or Textarea draws none of its own and takes the group's size.
     * `ghost` has no border or fill, and draws no focus ring: use it where the surrounding surface frames the field.
     * `glass` is a translucent fill over the backdrop, with a top highlight and a blur: use it on a surface
     * that already floats, not on a panel at rest.
     * The invalid ring stays.
     */
    variant?: Variant
    /** One step of the control scale. The input or textarea inside takes it too. */
    size?: Size
    /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the group fills its parent. */
    width?: FieldWidth
  };
}

/** An addon beside the field. A block addon stacks its content from the start; an inline one centers it. */
function Addon({
  className,
  align = 'inline-start',
  onClick,
  ...props
}: Addon.Props): React.JSX.Element {
  const isBlock = align === 'block-start' || align === 'block-end';
  return (
    <Flex
      role="group"
      data-input-group="addon"
      data-align={align}
      align="center"
      justify={isBlock ? 'flex-start' : 'center'}
      className={className}
      onClick={(event: React.MouseEvent<HTMLDivElement>) => {
        onClick?.(event);
        focusGroupedInput(event);
      }}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `InputGroup.Addon.Props`
namespace Addon {
  export type Props = Box.Props & {
    align?: AddonAlign
  };
}

function Button({
  className,
  type = 'button',
  size = 'xs',
  ...props
}: Button.Props): React.JSX.Element {
  return (
    <ButtonBase
      type={type}
      size={size}
      data-input-group="button"
      className={className}
      {...withDefaultVariant(props, 'ghost')}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `InputGroup.Button.Props`
namespace Button {
  export type Props = OmitFromUnion<ButtonBase.Props, 'size' | 'type'> & {
    type?: 'button' | 'submit' | 'reset'
    size?: ButtonSize
  };
}

function Text({ className, ...props }: Text.Props): React.JSX.Element {
  return (
    <span
      data-input-group="text"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `InputGroup.Text.Props`
namespace Text {
  export type Props = React.ComponentProps<'span'>;
}

export type { AddonAlign, ButtonSize, Size, Variant };
export { Addon, Button, Root, Text };
