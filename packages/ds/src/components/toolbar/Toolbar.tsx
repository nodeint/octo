import { Toolbar as ToolbarPrimitive } from '@base-ui/react/toolbar';

import { type ApprovedActionPaint, resolveToggleVariant, type TogglePaint, withDefaultVariant } from '../../lib/action';
import { paintName, type SurfaceEmphasis, type SurfaceTone } from '../../lib/paint';
import { Action } from '../action';
import { Button as ButtonBase } from '../button';
import { ButtonGroup } from '../button-group';
import { Stack } from '../stack';
import { Text as TextBase } from '../text';
import { Toggle as ToggleBase } from '../toggle';

/** A horizontal strip; vertical is not supported. */
function Root({
  className,
  tone = 'base',
  emphasis = 'surface',
  size = 'md',
  render,
  ...props
}: Root.Props): React.JSX.Element {
  return (
    <ToolbarPrimitive.Root
      data-toolbar="root"
      data-paint={paintName({ tone, emphasis })}
      data-group-size={size}
      data-group="root"
      className={className}
      render={render ?? <Stack orientation="horizontal" gap="0" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.Root.Props`
namespace Root {
  export type Props = Omit<ToolbarPrimitive.Root.Props, 'orientation'> & {
    /** Sets the identity colors of the buttons, toggles and inputs inside, over their own paint, like ButtonGroup. */
    tone?: SurfaceTone;
    /** How the rail is painted. */
    emphasis?: SurfaceEmphasis;
    /** One step of the control scale. The items inside take it and cannot override it. */
    size?: ButtonGroup.Size;
  };
}

function Group({ className, render, ...props }: Group.Props): React.JSX.Element {
  return (
    <ToolbarPrimitive.Group
      data-toolbar="group"
      className={className}
      render={render ?? <Stack orientation="horizontal" gap="0" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.Group.Props`
namespace Group {
  export type Props = ToolbarPrimitive.Group.Props;
}

/**
 * Toolbar item button. Compose popups via Base UI `render`:
 * `<Toolbar.Button render={<DropdownMenu.Trigger />} />`
 * Tooltip: `<Tooltip.Trigger render={<Toolbar.Button />} />`
 */
function Button({
  className,
  style,
  size = 'md',
  shape = 'default',
  render,
  ...props
}: Button.Props): React.JSX.Element {
  return (
    <Action.Root<'button'>
      data-toolbar="button"
      size={size}
      shape={shape}
      render={(
        <ToolbarPrimitive.Button
          className={className}
          style={style}
          focusableWhenDisabled={false}
          render={render ?? <button type="button" />}
        />
      )}
      {...withDefaultVariant(props, 'ghost')}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.Button.Props`
namespace Button {
  export type Props = ToolbarPrimitive.Button.Props & ApprovedActionPaint & {
    size?: ButtonBase.Size
    shape?: ButtonBase.Shape
  };
}

/**
 * Two-state toolbar item — still a Base UI `Toolbar.Button` (roving focus),
 * with the `toggle` recipe's pressed skin (`aria-pressed` / `data-pressed`).
 * Not a two-segment strip; use one toggle per binary mode.
 * Tooltip: `<Tooltip.Trigger render={<Toolbar.Toggle />} />`
 */
function Toggle({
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
}: Toggle.Props): React.JSX.Element {
  return (
    <Action.Root<'button'>
      type="button"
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
          render={render ?? <button type="button" />}
        />
      )}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.Toggle.Props`
namespace Toggle {
  export type Props = Omit<Button.Props, 'aria-pressed' | 'variant' | 'tone' | 'emphasis' | 'size'> & TogglePaint & {
    size?: ToggleBase.Size
    /** Controlled pressed state (two-state toolbar item). */
    pressed?: boolean
    /** Fill the glyph while pressed, as Toggle does. */
    fillIcon?: boolean
  };
}

/**
 * Static text inside the strip, such as a selection count. It takes the inline padding of a button of the strip's
 * size, so it lines up with the items beside it, and it does not wrap.
 */
function Text({ variant = 'label', overflow = 'no-wrap', ...props }: Text.Props): React.JSX.Element {
  return <TextBase data-toolbar="text" variant={variant} overflow={overflow} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.Text.Props`
namespace Text {
  export type Props = TextBase.Props<'span'>;
}

function Link({ className, ...props }: Link.Props): React.JSX.Element {
  return (
    <ToolbarPrimitive.Link
      data-toolbar="link"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.Link.Props`
namespace Link {
  export type Props = ToolbarPrimitive.Link.Props;
}

function Input({ className, ...props }: Input.Props): React.JSX.Element {
  return (
    <ToolbarPrimitive.Input
      data-field-control="root"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.Input.Props`
namespace Input {
  export type Props = ToolbarPrimitive.Input.Props;
}

function Separator({ className, bleed = false, ...props }: Separator.Props): React.JSX.Element {
  return (
    <ToolbarPrimitive.Separator
      data-toolbar="separator"
      data-bleed={bleed ? '' : undefined}
      orientation="vertical"
      data-separator="root"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.Separator.Props`
namespace Separator {
  export type Props = Omit<ToolbarPrimitive.Separator.Props, 'orientation'> & {
    /** Runs the line the full height of the toolbar. Off by default: it stops short of the top and bottom edge. */
    bleed?: boolean
  };
}

export { Button, Group, Input, Link, Root, Separator, Text, Toggle };
