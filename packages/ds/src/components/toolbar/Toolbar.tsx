import { Toolbar as ToolbarPrimitive } from '@base-ui/react/toolbar';
import * as React from 'react';

import {
  type ActionVariant,
  type ApprovedActionPaint,
  type TogglePaint,
  withDefaultVariant,
} from '../../lib/control';
import type { MenuItemPaint } from '../../lib/menu-item';
import { type SurfaceEmphasis, type SurfaceTone } from '../../lib/paint';
import { Box } from '../box';
import { Button as ButtonBase } from '../button';
import type { ButtonGroup } from '../button-group';
import { Control } from '../control';
import { ControlGroup } from '../control-group';
import { DropdownMenu } from '../dropdown-menu';
import { Icon } from '../icon';
import { Overflow } from '../overflow';
import { Text as TextBase } from '../text';
import { Toggle as ToggleBase } from '../toggle';

type Orientation = 'horizontal' | 'vertical';

/**
 * What the strip hands down to its items: the preset they take by default, how a popup of the strip is painted,
 * and the axis the items run along.
 */
type ToolbarPaint = Readonly<{
  variant: ActionVariant | undefined
  /** Whether the strip is `contrast`, so a popup opened from it matches; otherwise the popup keeps its own surface. */
  isContrast: boolean
  orientation: Orientation
}>;

const ToolbarPaintContext = React.createContext<ToolbarPaint>({
  variant: undefined,
  isContrast: false,
  orientation: 'horizontal',
});

/** Set inside `Menu`: a `Button` there takes part in the overflow. */
const MenuContext = React.createContext(false);

/** The `render` prop of a toolbar part: an element, or a function of the props and the part's state. */
type PartRender<State> =
  | React.ReactElement
  | ((props: React.HTMLAttributes<HTMLElement>, state: State) => React.ReactElement)
  | undefined

/** `ControlGroup` renders the element of a toolbar part; a render function keeps the toolbar state of that part. */
function withPartState<State>(
  render: PartRender<State>,
  state: State,
): React.ReactElement | ((props: React.HTMLAttributes<HTMLElement>) => React.ReactElement) | undefined {
  return typeof render === 'function' ? (props) => render(props, state) : render;
}

/**
 * A strip of items along one axis: horizontal by default, or vertical, as a rail beside the page. Its items stack
 * and its separators turn across the axis.
 * `variant` paints the strip as that action preset and is the default `variant` of the buttons and menu parts inside;
 * an item that sets its own `variant` keeps it. Without `variant`, `tone` and `emphasis` paint the strip and the items
 * keep their own paint.
 */
function Root({
  className,
  variant,
  tone = 'base',
  emphasis = 'surface',
  contrast,
  size = 'md',
  orientation = 'horizontal',
  layout = 'grouped',
  render,
  ...props
}: Root.Props): React.JSX.Element {
  const isContrast = contrast === true;
  const value = React.useMemo<ToolbarPaint>(
    () => ({ variant, isContrast, orientation }),
    [variant, isContrast, orientation],
  );

  return (
    <ToolbarPaintContext value={value}>
      <ToolbarPrimitive.Root
        data-toolbar="root"
        className={className}
        orientation={orientation}
        render={(props, state) => (layout === 'separated' ? (
          // A separated strip has no frame, so it takes no frame paint.
          <ControlGroup.Root
            {...props}
            layout="separated"
            size={size}
            orientation={orientation}
            contrast={contrast}
            render={withPartState(render, state)}
          />
        ) : (
          <ControlGroup.Root
            {...props}
            layout={layout}
            size={size}
            orientation={orientation}
            tone={tone}
            emphasis={emphasis}
            contrast={contrast}
            bordered
            render={withPartState(render, state)}
          />
        ))}
        {...props}
      />
    </ToolbarPaintContext>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.Root.Props`
namespace Root {
  export type Props = Omit<ToolbarPrimitive.Root.Props, 'orientation'>
    & Omit<Box.Props, 'variant' | 'tone' | 'emphasis' | 'bordered' | 'divided' | 'layout'>
    & {
      /** One step of the control scale. The items inside take it and cannot override it. */
      size?: ButtonGroup.Size;
      /** The axis the items run along. `vertical` stacks them, as a rail. Default `horizontal`. */
      orientation?: Orientation;
    }
    & (
      | {
        /**
         * How the items join. `grouped` (default) and `inset` draw one frame around the strip; `separated` draws no
         * frame and takes no frame paint.
         */
        layout?: Exclude<ControlGroup.Layout, 'separated'>
        /** An action preset: paints the strip and is the default of the items inside. */
        variant?: ActionVariant
        tone?: never
        emphasis?: never
      }
      | {
        layout?: Exclude<ControlGroup.Layout, 'grouped' | 'inset'>
        /** With `separated` there is no strip paint, only the default of the items inside. */
        variant?: ActionVariant
        tone?: never
        emphasis?: never
      }
      | {
        layout?: Exclude<ControlGroup.Layout, 'separated'>
        variant?: never
        /**
         * Sets the identity colors of the buttons, toggles and inputs inside, over their own paint, like ButtonGroup.
         */
        tone?: SurfaceTone
        /** How the rail is painted. */
        emphasis?: SurfaceEmphasis
      }
    );
}

function Group({ className, render, ...props }: Group.Props): React.JSX.Element {
  return (
    <ToolbarPrimitive.Group
      data-toolbar="group"
      className={className}
      render={(partProps, state) => <ControlGroup.Section {...partProps} render={withPartState(render, state)} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.Group.Props`
namespace Group {
  export type Props = ToolbarPrimitive.Group.Props;
}

function ButtonAction({
  className,
  style,
  size = 'md',
  shape = 'default',
  render,
  ...props
}: Button.Props): React.JSX.Element {
  const { variant: stripVariant = 'ghost' } = React.use(ToolbarPaintContext);

  return (
    <Control.Action<'button'>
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
      {...withDefaultVariant(props, stripVariant)}
    />
  );
}

/**
 * Toolbar item button. Compose popups via Base UI `render`:
 * `<Toolbar.Button render={<DropdownMenu.Trigger />} />`
 * Tooltip: `<Tooltip.Trigger render={<Toolbar.Button />} />`
 * Its `variant` defaults to the strip's `variant`.
 * Inside `Menu` it is a row item: with a `value` it folds into the matching `MenuButton` when it does not fit, and
 * without one it always shows. There `value` is that pairing key and does not reach the DOM.
 */
function Button(props: Button.Props): React.JSX.Element {
  const isInMenu = React.use(MenuContext);
  const id = React.useId();

  if (!isInMenu) return <ButtonAction {...props} />;

  const { value, ...rest } = props;
  const isPaired = typeof value === 'string';
  return (
    <Overflow.Item
      value={isPaired ? value : id}
      collapse={isPaired ? ['menu'] : undefined}
      render={<ButtonAction {...rest} />}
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
 * A row of buttons that folds the ones that do not fit into a menu. Put `Button`s with a `value`, then `MenuTrigger`,
 * then `MenuContent` with a `MenuButton` of the same `value` for each. The row is a `Toolbar.Group`; `render` replaces
 * it. To compose the parts yourself, use `Overflow` directly. It folds along the width, so use it in a horizontal
 * strip.
 */
function Menu({ render, ...props }: Menu.Props): React.JSX.Element {
  return (
    <Overflow.Root>
      <DropdownMenu.Root>
        <MenuContext value>
          <Overflow.List render={render ?? <Group />} {...props} />
        </MenuContext>
      </DropdownMenu.Root>
    </Overflow.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.Menu.Props`
namespace Menu {
  export type Props = Overflow.List.Props;
}

/**
 * The button that opens the menu, shown only while a button is folded. Without children it shows the `more-horizontal`
 * icon. Give it an `aria-label`.
 */
function MenuTrigger({ children, ...props }: MenuTrigger.Props): React.JSX.Element {
  return (
    <Overflow.Menu>
      <MenuContext value={false}>
        <Overflow.Trigger
          render={<DropdownMenu.Trigger render={<ButtonAction shape="icon" {...props} />} />}
        >
          {children ?? <Icon name="more-horizontal" />}
        </Overflow.Trigger>
      </MenuContext>
    </Overflow.Menu>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.MenuTrigger.Props`
namespace MenuTrigger {
  export type Props = Button.Props;
}

/**
 * The popup of the menu: it opens above or below the trigger and holds the `MenuButton`s. It matches the strip when the
 * strip is `contrast`. `side`, `align` and `sideOffset` place it; the rest goes to the surface of the rows.
 */
function MenuContent({
  side = 'bottom',
  align = 'end',
  sideOffset,
  ...props
}: MenuContent.Props): React.JSX.Element {
  const { isContrast } = React.use(ToolbarPaintContext);

  return (
    <Overflow.Menu>
      <DropdownMenu.Portal>
        <DropdownMenu.Positioner side={side} align={align} sideOffset={sideOffset}>
          <DropdownMenu.Popup>
            <DropdownMenu.Content contrast={isContrast} emphasis={isContrast ? 'surface' : undefined} {...props} />
          </DropdownMenu.Popup>
        </DropdownMenu.Positioner>
      </DropdownMenu.Portal>
    </Overflow.Menu>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.MenuContent.Props`
namespace MenuContent {
  export type Props = DropdownMenu.Content.Props & Pick<DropdownMenu.Positioner.Props, 'side' | 'align' | 'sideOffset'>;
}

/**
 * The row for the `Button` of the same `value`, shown while that button is folded. Its paint is a `variant`, or a
 * `tone` with an `emphasis` as on `Button`; without either, it takes the strip's `variant`. Put an icon and text in
 * it, as in a button.
 */
function MenuButton({ value, variant, tone, emphasis, ...props }: MenuButton.Props): React.JSX.Element {
  const { variant: stripVariant } = React.use(ToolbarPaintContext);

  const paint: MenuItemPaint = tone === undefined ? { variant: variant ?? stripVariant } : { tone, emphasis };
  const item = <DropdownMenu.Item {...paint} {...props} />;

  return <Overflow.MenuItem value={value} render={item} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.MenuButton.Props`
namespace MenuButton {
  export type Props = Omit<DropdownMenu.Item.Props, 'value' | 'render' | 'variant' | 'tone' | 'emphasis'> & ApprovedActionPaint & {
    /** The `value` of the `Button` this row stands for. */
    value: string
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
    <Control.Action<'button'>
      type="button"
      data-toolbar="toggle"
      data-toggle="root"
      variant={variant ?? emphasis ?? 'ghost'}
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

function Input({ className, render, ...props }: Input.Props): React.JSX.Element {
  return (
    <Control.Field<typeof ToolbarPrimitive.Input>
      render={<ToolbarPrimitive.Input render={render} />}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Toolbar.Input.Props`
namespace Input {
  export type Props = Omit<ToolbarPrimitive.Input.Props, 'size' | 'width'>;
}

function Separator({ className, bleed = false, render, ...props }: Separator.Props): React.JSX.Element {
  const { orientation: stripOrientation } = React.use(ToolbarPaintContext);
  // A line runs across the strip's axis: vertical in a row, horizontal in a column.
  const orientation: Orientation = stripOrientation === 'vertical' ? 'horizontal' : 'vertical';

  return (
    <ToolbarPrimitive.Separator
      data-toolbar="separator"
      orientation={orientation}
      className={className}
      render={(partProps, state) => (
        <ControlGroup.Separator
          {...partProps}
          orientation={orientation}
          bleed={bleed}
          render={withPartState(render, state)}
        />
      )}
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

export { Button, Group, Input, Link, Menu, MenuButton, MenuContent, MenuTrigger, Root, Separator, Text, Toggle };
