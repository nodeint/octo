
import type { PaintName } from '../../lib/paint';
import { cn } from '../../lib/utils';
import { Separator } from '../separator/Separator';

type ButtonGroupOrientation = 'horizontal' | 'vertical'
type ButtonGroupVariant = 'outline' | 'secondary' | 'primary'
type ButtonGroupSize = 'xs' | 'sm' | 'md' | 'lg'

const VARIANT_PAINT: Record<ButtonGroupVariant, { paint: PaintName, bordered: boolean }> = {
  outline: { paint: 'base-ghost', bordered: true },
  secondary: { paint: 'base-solid-subtle', bordered: false },
  primary: { paint: 'primary-solid', bordered: false },
};

function ButtonGroup({
  className,
  orientation = 'horizontal',
  variant = 'outline',
  size,
  ...props
}: React.ComponentProps<'div'> & {
  orientation?: ButtonGroupOrientation
  /**
   * Sets the identity colors (fill, text, border) of the buttons inside, over their own variant.
   * Only `outline` draws a border; `secondary` is a subtle fill and `primary` the solid primary fill.
   * Focus and invalid paint stay with the child. Defaults to outline.
   */
  variant?: ButtonGroupVariant
  /**
   * One step of the control scale. The buttons inside take it and cannot override it.
   * Without it each child keeps its own.
   */
  size?: ButtonGroupSize
}): React.JSX.Element {
  const paint = VARIANT_PAINT[variant];
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      data-group-variant={variant}
      data-paint={paint.paint}
      data-bordered={paint.bordered ? '' : undefined}
      data-group-size={size}
      data-group="root"
      className={cn('button-group', className)}
      {...props}
    />
  );
}

type ButtonGroupSeparatorProps = React.ComponentProps<typeof Separator> & {
  /** Runs the line the full length of the group. Off by default: the line stops short of the group's edge. */
  bleed?: boolean
}

function ButtonGroupSeparator({
  className,
  orientation = 'vertical',
  bleed = false,
  ...props
}: ButtonGroupSeparatorProps): React.JSX.Element {
  return (
    <Separator
      data-slot="button-group-separator"
      data-bleed={bleed ? '' : undefined}
      orientation={orientation}
      className={cn('button-group-separator', className)}
      {...props}
    />
  );
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
};
export type { ButtonGroupOrientation, ButtonGroupSeparatorProps, ButtonGroupSize, ButtonGroupVariant };
