'use client';

import { ContextMenu as ContextMenuPrimitive } from '@base-ui/react/context-menu';
import * as React from 'react';

import type { MenuItemPaint } from '../../lib/menu-item';
import { List } from '../list';
import { Separator as SeparatorBase } from '../separator';

type ItemOwnProps = MenuItemPaint & {
  size?: List.ItemSize
}

function Root(props: Root.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Root {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.Root.Props`
namespace Root {
  export type Props = ContextMenuPrimitive.Root.Props;
}

function Trigger({ style, ...props }: Trigger.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Trigger data-context-menu="trigger" style={{ userSelect: 'none', ...style }} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.Trigger.Props`
namespace Trigger {
  export type Props = ContextMenuPrimitive.Trigger.Props;
}

function Portal(props: Portal.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Portal data-context-menu="portal" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.Portal.Props`
namespace Portal {
  export type Props = ContextMenuPrimitive.Portal.Props;
}

/** Places the popup at the pointer. A submenu takes the same defaults. */
function Positioner({
  align = 'start',
  alignOffset = 4,
  side = 'right',
  sideOffset = 0,
  ...props
}: Positioner.Props): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Positioner
      data-context-menu="positioner"
      data-floating="positioner"
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.Positioner.Props`
namespace Positioner {
  export type Props = ContextMenuPrimitive.Positioner.Props;
}

function Popup(props: Popup.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Popup data-context-menu="popup" data-floating="popup" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.Popup.Props`
namespace Popup {
  export type Props = ContextMenuPrimitive.Popup.Props;
}

/** The surface of the items, a `List.PopupContent`. Put it inside a `ContextMenu.Popup`, around the items. */
function Content(props: Content.Props): React.JSX.Element {
  return <List.PopupContent data-context-menu="content" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.Content.Props`
namespace Content {
  export type Props = List.PopupContent.Props;
}

function Group({ render, ...props }: Group.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Group data-context-menu="group" render={render ?? <List.Group />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.Group.Props`
namespace Group {
  export type Props = ContextMenuPrimitive.Group.Props;
}

/** The title of a group. Compose a `List.GroupLabel` inside it. */
function GroupLabel({ render, ...props }: GroupLabel.Props): React.JSX.Element {
  return <ContextMenuPrimitive.GroupLabel data-context-menu="group-label" render={render ?? <List.GroupHeader />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.GroupLabel.Props`
namespace GroupLabel {
  export type Props = ContextMenuPrimitive.GroupLabel.Props;
}

/** A row that runs an action: a `List.ItemButton`. Compose `List` parts inside it. */
function Item({ variant, tone, emphasis, size, render, ...props }: Item.Props): React.JSX.Element {
  const paint: MenuItemPaint = tone === undefined ? { variant } : { tone, emphasis };

  return (
    <ContextMenuPrimitive.Item
      data-context-menu="item"
      nativeButton
      render={render ?? <List.ItemButton {...paint} size={size} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.Item.Props`
namespace Item {
  export type Props = ContextMenuPrimitive.Item.Props & ItemOwnProps;
}

/** The row that opens a submenu. Compose its chevron inside it. */
function SubmenuTrigger({ variant, tone, emphasis, size, render, ...props }: SubmenuTrigger.Props): React.JSX.Element {
  const paint: MenuItemPaint = tone === undefined ? { variant } : { tone, emphasis };

  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-context-menu="submenu-trigger"
      nativeButton
      render={render ?? <List.ItemButton {...paint} size={size} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.SubmenuTrigger.Props`
namespace SubmenuTrigger {
  export type Props = ContextMenuPrimitive.SubmenuTrigger.Props & ItemOwnProps;
}

function CheckboxItem({ variant, tone, emphasis, size, render, ...props }: CheckboxItem.Props): React.JSX.Element {
  const paint: MenuItemPaint = tone === undefined ? { variant } : { tone, emphasis };

  return (
    <ContextMenuPrimitive.CheckboxItem
      data-context-menu="checkbox-item"
      nativeButton
      render={render ?? <List.ItemButton {...paint} size={size} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.CheckboxItem.Props`
namespace CheckboxItem {
  export type Props = ContextMenuPrimitive.CheckboxItem.Props & ItemOwnProps;
}

function RadioItem({ variant, tone, emphasis, size, render, ...props }: RadioItem.Props): React.JSX.Element {
  const paint: MenuItemPaint = tone === undefined ? { variant } : { tone, emphasis };

  return (
    <ContextMenuPrimitive.RadioItem
      data-context-menu="radio-item"
      nativeButton
      render={render ?? <List.ItemButton {...paint} size={size} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.RadioItem.Props`
namespace RadioItem {
  export type Props = ContextMenuPrimitive.RadioItem.Props & ItemOwnProps;
}

function CheckboxItemIndicator(props: CheckboxItemIndicator.Props): React.JSX.Element {
  return <ContextMenuPrimitive.CheckboxItemIndicator data-context-menu="checkbox-item-indicator" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: `CheckboxItemIndicator.Props`
namespace CheckboxItemIndicator {
  export type Props = ContextMenuPrimitive.CheckboxItemIndicator.Props;
}

function RadioGroup({ render, ...props }: RadioGroup.Props): React.JSX.Element {
  return <ContextMenuPrimitive.RadioGroup data-context-menu="radio-group" render={render ?? <List.Group />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.RadioGroup.Props`
namespace RadioGroup {
  export type Props = ContextMenuPrimitive.RadioGroup.Props;
}

function RadioItemIndicator(props: RadioItemIndicator.Props): React.JSX.Element {
  return <ContextMenuPrimitive.RadioItemIndicator data-context-menu="radio-item-indicator" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.RadioItemIndicator.Props`
namespace RadioItemIndicator {
  export type Props = ContextMenuPrimitive.RadioItemIndicator.Props;
}

function SubmenuRoot(props: SubmenuRoot.Props): React.JSX.Element {
  return <ContextMenuPrimitive.SubmenuRoot {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.SubmenuRoot.Props`
namespace SubmenuRoot {
  export type Props = ContextMenuPrimitive.SubmenuRoot.Props;
}

/** A line between rows. It bleeds to the menu edges. */
function Separator({ render, ...props }: Separator.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Separator data-context-menu="separator" render={render ?? <SeparatorBase />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.Separator.Props`
namespace Separator {
  export type Props = ContextMenuPrimitive.Separator.Props;
}

/** The end of a row that holds a key hint. Compose a `Kbd` inside it. */
function Shortcut(props: Shortcut.Props): React.JSX.Element {
  return <List.ItemAddon align="end" data-context-menu="shortcut" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ContextMenu.Shortcut.Props`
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
