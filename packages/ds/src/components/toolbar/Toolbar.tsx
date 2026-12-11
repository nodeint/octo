import { Toolbar as ToolbarPrimitive } from '@base-ui/react/toolbar';

import { type ActionVariant, type ApprovedActionPaint, resolveToggleVariant, type TogglePaint, withDefaultVariant } from '../../lib/action';
import { paintName, type SurfaceEmphasis, type SurfaceTone } from '../../lib/paint';
import { cn } from '../../lib/utils';
import { Action } from '../action/Action';
import { type ButtonShape, type ButtonSize } from '../button/Button';
import { type ButtonGroupSize } from '../button-group/ButtonGroup';
import { Stack } from '../stack/Stack';
import { type ToggleSize } from '../toggle/Toggle';

/** A horizontal strip; vertical is not supported. */
type ToolbarProps = Omit<ToolbarPrimitive.Root.Props, 'orientation'> & {
  /** Sets the identity colors of the buttons, toggles and inputs inside, over their own paint, as ButtonGroup does. */
  tone?: SurfaceTone
  /** How the rail is painted. */
  emphasis?: SurfaceEmphasis
  /** One step of the control scale. The items inside take it and cannot override it. */
  size?: ButtonGroupSize
}

function Toolbar({
  className,
  tone = 'base',
  emphasis = 'surface',
  size = 'md',
  ...props
}: ToolbarProps): React.JSX.Element {
  return (
    <ToolbarPrimitive.Root
      data-slot="toolbar"
      data-toolbar="root"
      data-paint={paintName({ tone, emphasis })}
      data-group-size={size}
      data-group="root"
      className={className}
      render={<Stack orientation="horizontal" gap="0" />}
      {...props}
    />
  );
}

function ToolbarGroup({
  className,
  ...props
}: ToolbarPrimitive.Group.Props): React.JSX.Element {
  return (
    <ToolbarPrimitive.Group
      data-slot="toolbar-group"
      data-toolbar="group"
      className={className}
      render={<Stack orientation="horizontal" gap="0" />}
      {...props}
    />
  );
}

type ToolbarButtonProps = ToolbarPrimitive.Button.Props & ApprovedActionPaint & {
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
  style,
  size = 'md',
  shape = 'default',
  render,
  ...props
}: ToolbarButtonProps): React.JSX.Element {
  return (
    <Action<'button'>
      data-slot="toolbar-button"
      data-toolbar="button"
      size={size}
      shape={shape}
      render={(
        <ToolbarPrimitive.Button
          className={cn('button', className)}
          style={style}
          focusableWhenDisabled={false}
          render={render}
        />
      )}
      {...withDefaultVariant(props, 'ghost')}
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
  style,
  variant,
  emphasis,
  size = 'md',
  shape = 'icon',
  pressed = false,
  fillIcon = false,
  render,
  ...props
}: ToolbarToggleProps): React.JSX.Element {
  return (
    <Action<'button'>
      type="button"
      data-slot="toolbar-toggle"
      data-toolbar="toggle"
      data-toggle="root"
      variant={resolveToggleVariant({ variant, emphasis }, 'ghost')}
      size={size}
      shape={shape}
      data-pressed={pressed ? 'true' : undefined}
      data-fill-icon={fillIcon ? '' : undefined}
      aria-pressed={pressed}
      render={(
        <ToolbarPrimitive.Button
          className={className}
          style={style}
          render={render}
        />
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
      data-toolbar="link"
      className={className}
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
      data-field-control="root"
      className={className}
      {...props}
    />
  );
}

type ToolbarSeparatorProps = Omit<ToolbarPrimitive.Separator.Props, 'orientation'> & {
  /** Runs the line the full height of the toolbar. Off by default: the line stops short of the top and bottom edge. */
  bleed?: boolean
}

function ToolbarSeparator({
  className,
  bleed = false,
  ...props
}: ToolbarSeparatorProps): React.JSX.Element {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      data-toolbar="separator"
      data-bleed={bleed ? '' : undefined}
      orientation="vertical"
      data-separator="root"
      className={className}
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
type ToolbarButtonVariant = ActionVariant

export type {
  ToolbarButtonProps,
  ToolbarButtonShape,
  ToolbarButtonSize,
  ToolbarButtonVariant,
  ToolbarProps,
  ToolbarSeparatorProps,
  ToolbarToggleProps,
};
