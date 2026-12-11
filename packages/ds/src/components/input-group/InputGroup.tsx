import * as React from 'react';

import { withDefaultVariant } from '../../lib/action';
import type { FieldWidth } from '../../lib/field-width';
import { type GroupFieldVariant, resolveGroupPaint } from '../../lib/group-paint';
import type { OmitFromUnion } from '../../lib/paint';
import { cn } from '../../lib/utils';
import { Button, type ButtonProps } from '../button/Button';

type InputGroupAddonAlign = 'inline-start' | 'inline-end' | 'block-start' | 'block-end'
type InputGroupVariant = Exclude<GroupFieldVariant, 'secondary'>
type InputGroupButtonSize = 'xs' | 'sm' | 'md'
type InputGroupSize = 'xs' | 'sm' | 'md' | 'lg'

function isClickInsideButton(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && target.closest('button') !== null;
}

function focusGroupedInput(event: React.MouseEvent<HTMLDivElement>) {
  if (isClickInsideButton(event.target)) {
    return;
  }
  event.currentTarget.parentElement?.querySelector('input')?.focus();
}

function InputGroup({
  className,
  variant = 'outline',
  size = 'md',
  width,
  ...props
}: Omit<React.ComponentProps<'div'>, 'width'> & {
  /**
   * Sets the border and fill of the group and the colors of its addons. Defaults to outline.
   * A direct Input or Textarea draws none of its own and takes the group's size.
   * `ghost` has no border or fill, and draws no focus ring: use it where the surrounding surface frames the field.
   * The invalid ring stays.
   */
  variant?: InputGroupVariant
  /** One step of the control scale. The input or textarea inside takes it too. */
  size?: InputGroupSize
  /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the group fills its parent. */
  width?: FieldWidth
}): React.JSX.Element {
  const paint = resolveGroupPaint(variant);
  return (
    <div
      data-slot="input-group"
      data-group-variant={variant}
      data-group-size={size}
      data-field-width={width}
      data-paint={paint.paint}
      data-bordered={paint.bordered ? '' : undefined}
      role="group"
      data-group="root"
      className={cn('input-group', className)}
      {...props}
    />
  );
}

function InputGroupAddon({
  className,
  align = 'inline-start',
  ...props
}: React.ComponentProps<'div'> & {
  align?: InputGroupAddonAlign
}): React.JSX.Element {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn('input-group-addon', className)}
      onClick={focusGroupedInput}
      {...props}
    />
  );
}

function InputGroupButton({
  className,
  type = 'button',
  size = 'xs',
  ...props
}: OmitFromUnion<ButtonProps, 'size' | 'type'> & {
  type?: 'button' | 'submit' | 'reset'
  size?: InputGroupButtonSize
}): React.JSX.Element {
  return (
    <Button
      type={type}
      size={size}
      className={cn('input-group-button', className)}
      {...withDefaultVariant(props, 'ghost')}
    />
  );
}

function InputGroupText({ className, ...props }: React.ComponentProps<'span'>): React.JSX.Element {
  return (
    <span
      className={cn('input-group-text', className)}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
};
export type { InputGroupAddonAlign, InputGroupButtonSize, InputGroupSize, InputGroupVariant };
