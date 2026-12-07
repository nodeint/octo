import { Toolbar as ToolbarPrimitive } from '@base-ui/react/toolbar';
import { createContext, useContext } from 'react';

import { type ButtonPaint, type ButtonVariant, paintName, resolveButtonPaint, resolveTogglePaint, type SurfaceEmphasis, type SurfaceTone, type TogglePaint } from '../../lib/paint';
import { cn } from '../../lib/utils';
import { type ButtonShape, type ButtonSize } from '../button/Button';
import { type ButtonGroupSize } from '../button-group/ButtonGroup';
import { Stack } from '../stack/Stack';
import { type ToggleSize } from '../toggle/Toggle';

type ToolbarOrientation = 'horizontal' | 'vertical'

const ToolbarOrientationContext = createContext<ToolbarOrientation>('horizontal');

type ToolbarProps = ToolbarPrimitive.Root.Props & {
  /** Sets the identity colors of the buttons, toggles and inputs inside, over their own paint, as ButtonGroup does. */
  tone?: SurfaceTone
  /** How the rail is painted. */
  emphasis?: SurfaceEmphasis
  /** One step of the control scale. The items inside take it and cannot override it. */
  size?: ButtonGroupSize
}

function Toolbar({
  className,
  orientation = 'horizontal',
  tone = 'base',
  emphasis = 'surface',
  size = 'md',
  ...props
}: ToolbarProps): React.JSX.Element {
  return (
    <ToolbarOrientationContext.Provider value={orientation}>
    <ToolbarPrimitive.Root
      data-slot="toolbar"
      data-paint={paintName({ tone, emphasis })}
      data-group-size={size}
      data-orientation={orientation}
      orientation={orientation}
      className={cn('group toolbar', className)}
      render={<Stack orientation={orientation} align="center" gap="sm" />}
      {...props}
    />
    </ToolbarOrientationContext.Provider>
  );
}

function ToolbarGroup({
  className,
  ...props
}: ToolbarPrimitive.Group.Props): React.JSX.Element {
  const orientation = useContext(ToolbarOrientationContext);
  return (
    <ToolbarPrimitive.Group
      data-slot="toolbar-group"
      className={cn('toolbar-group', className)}
      render={<Stack orientation={orientation} align="center" gap="sm" />}
      {...props}
    />
  );
}

type ToolbarButtonProps = ToolbarPrimitive.Button.Props & ButtonPaint & {
  size?: ButtonSize
  shape?: ButtonShape
}

/**
 * Toolbar item button. Compose popups via Base UI `render`:
 * `<ToolbarButton render={<DropdownMenuTrigger />} />`
 * Tooltip: `<TooltipTrigger render={<ToolbarButton />} />`
 */
function ToolbarButton({
  className,
  variant,
  tone,
  emphasis,
  size = 'md',
  shape = 'default',
  ...props
}: ToolbarButtonProps): React.JSX.Element {
  const paint = resolveButtonPaint({ variant, tone, emphasis }, 'ghost');
  return (
    <ToolbarPrimitive.Button
      data-slot="toolbar-button"
      data-paint={paintName(paint)}
      data-bordered={paint.bordered ? '' : undefined}
      data-action-size={size}
      data-shape={shape}
      className={cn('action button toolbar-button', className)}
      focusableWhenDisabled={false}
      {...props}
    />
  );
}

type ToolbarToggleProps = Omit<ToolbarButtonProps, 'aria-pressed' | 'variant' | 'tone' | 'emphasis' | 'size'> & TogglePaint & {
  size?: ToggleSize
  /** Controlled pressed state (two-state toolbar item). */
  pressed?: boolean
  /** Fill the glyph while pressed, as Toggle does. */
  fillIcon?: boolean
}

/**
 * Two-state toolbar item — still a Base UI `Toolbar.Button` (roving focus),
 * with the `toggle` recipe's pressed skin (`aria-pressed` / `data-pressed`).
 * Not a two-segment strip; use one toggle per binary mode.
 * Tooltip: `<TooltipTrigger render={<ToolbarToggle />} />`
 */
function ToolbarToggle({
  className,
  variant,
  emphasis,
  size = 'md',
  shape = 'icon',
  pressed = false,
  fillIcon = false,
  ...props
}: ToolbarToggleProps): React.JSX.Element {
  const paint = resolveTogglePaint({ variant, emphasis }, 'ghost');
  return (
    <ToolbarPrimitive.Button
      type="button"
      data-slot="toolbar-toggle"
      data-paint={paintName(paint)}
      data-bordered={paint.bordered ? '' : undefined}
      data-action-size={size}
      data-shape={shape}
      data-pressed={pressed ? 'true' : undefined}
      data-fill-icon={fillIcon ? '' : undefined}
      aria-pressed={pressed}
      className={cn(
        'action toggle toolbar-button toolbar-toggle',
        className
      )}
      {...props}
    />
  );
}

function ToolbarLink({
  className,
  ...props
}: ToolbarPrimitive.Link.Props): React.JSX.Element {
  return (
    <ToolbarPrimitive.Link
      data-slot="toolbar-link"
      className={cn('toolbar-link', className)}
      {...props}
    />
  );
}

function ToolbarInput({
  className,
  ...props
}: ToolbarPrimitive.Input.Props): React.JSX.Element {
  return (
    <ToolbarPrimitive.Input
      data-slot="toolbar-input"
      data-field-size="sm"
      className={cn('field-control', className)}
      {...props}
    />
  );
}

function ToolbarSeparator({
  className,
  orientation = 'vertical',
  ...props
}: ToolbarPrimitive.Separator.Props): React.JSX.Element {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      orientation={orientation}
      className={cn('toolbar-separator separator', className)}
      {...props}
    />
  );
}

export {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
  ToolbarToggle,
};
type ToolbarButtonSize = ButtonSize
type ToolbarButtonShape = ButtonShape
type ToolbarButtonVariant = ButtonVariant

export type {
  ToolbarButtonProps,
  ToolbarButtonShape,
  ToolbarButtonSize,
  ToolbarButtonVariant,
  ToolbarOrientation,
  ToolbarProps,
  ToolbarToggleProps,
};
