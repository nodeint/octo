'use client';

import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import * as React from 'react';

import type { ActionPaint, ApprovedActionPaint } from '../../lib/action';
import type { MenuItemPaint } from '../../lib/menu-item';
import { Action } from '../action';
import { Button } from '../button';
import { List } from '../list';
import { Separator as SeparatorBase } from '../separator';

type ItemOwnProps = MenuItemPaint & {
  size?: List.ItemSize
}

function Root(props: Root.Props): React.JSX.Element {
  return <MenuPrimitive.Root {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.Root.Props`
namespace Root {
  export type Props = MenuPrimitive.Root.Props;
}

/**
 * A trigger with the action paint. `render` replaces the element, and then `size`, `shape` and the paint props do not
 * apply. Pass `nativeButton={false}` when `render` supplies a non-button element.
 * Attributes from a parent `render` reach the default action, so `Toolbar.Button` and `Button` keep their own.
 */
function Trigger({
  size = 'md',
  shape = 'default',
  variant = 'secondary',
  tone,
  emphasis,
  flush,
  render,
  ...props
}: Trigger.Props): React.JSX.Element {
  const paint: ActionPaint = tone === undefined ? { variant } : { tone, emphasis };

  return (
    <MenuPrimitive.Trigger
      data-dropdown-menu="trigger"
      render={render ?? <Action.Root<'button'> render={<button />} size={size} shape={shape} flush={flush} {...paint} />}
      {...props}
      // The painted button needs its own default; Base UI keeps the one it adds to a custom `render`.
      {...(render === undefined && { type: props.type ?? 'button' })}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.Trigger.Props`
namespace Trigger {
  export type Props = MenuPrimitive.Trigger.Props & ApprovedActionPaint & {
    size?: Button.Size
    shape?: Button.Shape
    flush?: Button.Flush
  };
}

function Portal(props: Portal.Props): React.JSX.Element {
  return <MenuPrimitive.Portal data-dropdown-menu="portal" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.Portal.Props`
namespace Portal {
  export type Props = MenuPrimitive.Portal.Props;
}

/**
 * Places the popup below the trigger. For a submenu pass `side="right"`, `sideOffset={0}` and `alignOffset={-3}`
 * to open it beside its trigger.
 */
function Positioner({
  align = 'start',
  alignOffset = 0,
  side = 'bottom',
  sideOffset = 4,
  ...props
}: Positioner.Props): React.JSX.Element {
  return (
    <MenuPrimitive.Positioner
      data-dropdown-menu="positioner"
      data-floating="positioner"
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.Positioner.Props`
namespace Positioner {
  export type Props = MenuPrimitive.Positioner.Props;
}

function Popup(props: Popup.Props): React.JSX.Element {
  return <MenuPrimitive.Popup data-dropdown-menu="popup" data-floating="popup" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.Popup.Props`
namespace Popup {
  export type Props = MenuPrimitive.Popup.Props;
}

/** The surface of the items, a `List.PopupContent`. Put it inside a `DropdownMenu.Popup`, around the items. */
function Content(props: Content.Props): React.JSX.Element {
  return <List.PopupContent data-dropdown-menu="content" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.Content.Props`
namespace Content {
  export type Props = List.PopupContent.Props;
}

function Group({ render, ...props }: Group.Props): React.JSX.Element {
  return <MenuPrimitive.Group data-dropdown-menu="group" render={render ?? <List.Group />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.Group.Props`
namespace Group {
  export type Props = MenuPrimitive.Group.Props;
}

/** The title of a group. Compose a `List.GroupLabel` inside it. */
function GroupLabel({ render, ...props }: GroupLabel.Props): React.JSX.Element {
  return <MenuPrimitive.GroupLabel data-dropdown-menu="group-label" render={render ?? <List.GroupHeader />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.GroupLabel.Props`
namespace GroupLabel {
  export type Props = MenuPrimitive.GroupLabel.Props;
}

/** A row that runs an action: a `List.ItemButton`. Compose `List` parts inside it. */
function Item({ variant, tone, emphasis, size, render, ...props }: Item.Props): React.JSX.Element {
  const paint: MenuItemPaint = tone === undefined ? { variant } : { tone, emphasis };

  return (
    <MenuPrimitive.Item
      data-dropdown-menu="item"
      nativeButton
      render={render ?? <List.ItemButton {...paint} size={size} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.Item.Props`
namespace Item {
  export type Props = MenuPrimitive.Item.Props & ItemOwnProps;
}

/** The row that opens a submenu. Compose its chevron inside it. */
function SubmenuTrigger({ variant, tone, emphasis, size, render, ...props }: SubmenuTrigger.Props): React.JSX.Element {
  const paint: MenuItemPaint = tone === undefined ? { variant } : { tone, emphasis };

  return (
    <MenuPrimitive.SubmenuTrigger
      data-dropdown-menu="submenu-trigger"
      nativeButton
      render={render ?? <List.ItemButton {...paint} size={size} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.SubmenuTrigger.Props`
namespace SubmenuTrigger {
  export type Props = MenuPrimitive.SubmenuTrigger.Props & ItemOwnProps;
}

function CheckboxItem({ variant, tone, emphasis, size, render, ...props }: CheckboxItem.Props): React.JSX.Element {
  const paint: MenuItemPaint = tone === undefined ? { variant } : { tone, emphasis };

  return (
    <MenuPrimitive.CheckboxItem
      data-dropdown-menu="checkbox-item"
      nativeButton
      render={render ?? <List.ItemButton {...paint} size={size} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.CheckboxItem.Props`
namespace CheckboxItem {
  export type Props = MenuPrimitive.CheckboxItem.Props & ItemOwnProps;
}

function RadioItem({ variant, tone, emphasis, size, render, ...props }: RadioItem.Props): React.JSX.Element {
  const paint: MenuItemPaint = tone === undefined ? { variant } : { tone, emphasis };

  return (
    <MenuPrimitive.RadioItem
      data-dropdown-menu="radio-item"
      nativeButton
      render={render ?? <List.ItemButton {...paint} size={size} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.RadioItem.Props`
namespace RadioItem {
  export type Props = MenuPrimitive.RadioItem.Props & ItemOwnProps;
}

function CheckboxItemIndicator(props: CheckboxItemIndicator.Props): React.JSX.Element {
  return <MenuPrimitive.CheckboxItemIndicator data-dropdown-menu="checkbox-item-indicator" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: `CheckboxItemIndicator.Props`
namespace CheckboxItemIndicator {
  export type Props = MenuPrimitive.CheckboxItemIndicator.Props;
}

function RadioGroup({ render, ...props }: RadioGroup.Props): React.JSX.Element {
  return <MenuPrimitive.RadioGroup data-dropdown-menu="radio-group" render={render ?? <List.Group />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.RadioGroup.Props`
namespace RadioGroup {
  export type Props = MenuPrimitive.RadioGroup.Props;
}

function RadioItemIndicator(props: RadioItemIndicator.Props): React.JSX.Element {
  return <MenuPrimitive.RadioItemIndicator data-dropdown-menu="radio-item-indicator" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.RadioItemIndicator.Props`
namespace RadioItemIndicator {
  export type Props = MenuPrimitive.RadioItemIndicator.Props;
}

function SubmenuRoot(props: SubmenuRoot.Props): React.JSX.Element {
  return <MenuPrimitive.SubmenuRoot {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.SubmenuRoot.Props`
namespace SubmenuRoot {
  export type Props = MenuPrimitive.SubmenuRoot.Props;
}

/** A line between rows. It bleeds to the menu edges. */
function Separator({ render, ...props }: Separator.Props): React.JSX.Element {
  return <MenuPrimitive.Separator data-dropdown-menu="separator" render={render ?? <SeparatorBase />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.Separator.Props`
namespace Separator {
  export type Props = MenuPrimitive.Separator.Props;
}

/** A key hint at the end of a row. */
function Shortcut({ style, ...props }: Shortcut.Props): React.JSX.Element {
  return <List.ItemAddon align="end" data-dropdown-menu="shortcut" style={{ marginInlineStart: 'auto', ...style }} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DropdownMenu.Shortcut.Props`
namespace Shortcut {
  export type Props = List.ItemAddon.Props;
}

export {
  CheckboxItem,
  CheckboxItemIndicator,
  Content,
  Group,
  GroupLabel,
  Item,
  Popup,
  Portal,
  Positioner,
  RadioGroup,
  RadioItem,
  RadioItemIndicator,
  Root,
  Separator,
  Shortcut,
  SubmenuRoot,
  SubmenuTrigger,
  Trigger,
};
