'use client';

import { ContextMenu as ContextMenuPrimitive } from '@base-ui/react/context-menu';
import * as React from 'react';

import type { MenuItemVariant } from '../../lib/menu-item';
import { Action } from '../action';
import { Icon } from '../icon';
import { Kbd } from '../kbd';
import { List } from '../list';
import { Separator } from '../separator';

function ContextMenu({ ...props }: ContextMenuPrimitive.Root.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Root {...props} />;
}

function ContextMenuPortal({ ...props }: ContextMenuPrimitive.Portal.Props): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Portal {...props} />
  );
}

function ContextMenuTrigger({
  style,
  ...props
}: ContextMenuPrimitive.Trigger.Props): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Trigger
      style={{ userSelect: 'none', ...style }}
      {...props}
    />
  );
}

/** The surface of the items, a `List.PopupContent`. Put it inside a `ContextMenuPopup`, around the items. */
const ContextMenuContent = List.PopupContent;

type ContextMenuPopupProps = ContextMenuPrimitive.Popup.Props &
  Pick<
    ContextMenuPrimitive.Positioner.Props,
    'align' | 'alignOffset' | 'side' | 'sideOffset' | 'anchor' | 'positionMethod'
  >

/** The menu surface in a portal, placed at the pointer. Compose a `ContextMenuContent` inside it. */
function ContextMenuPopup({
  className,
  align = 'start',
  alignOffset = 4,
  side = 'right',
  sideOffset = 0,
  anchor,
  positionMethod,
  ...props
}: ContextMenuPopupProps): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner
        data-floating="positioner"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        anchor={anchor}
        positionMethod={positionMethod}
      >
        <ContextMenuPrimitive.Popup
          data-floating="popup"
          className={className}
          {...props}
        />
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  );
}

function ContextMenuGroup(props: ContextMenuPrimitive.Group.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Group render={<List.Group />} {...props} />;
}

/** The title of a group, in a `List.GroupHeader`. */
function ContextMenuLabel({ children, ...props }: ContextMenuPrimitive.GroupLabel.Props): React.JSX.Element {
  return (
    <ContextMenuPrimitive.GroupLabel render={<List.GroupHeader />} {...props}>
      <List.GroupLabel>{children}</List.GroupLabel>
    </ContextMenuPrimitive.GroupLabel>
  );
}

type ContextMenuItemOwnProps = {
  /** `destructive` marks an action that removes something. Default `ghost`. */
  variant?: MenuItemVariant
  size?: Action.Size
}

type ContextMenuCheckableItemOwnProps = ContextMenuItemOwnProps & {
  /** The end of the row the check indicator sits at. Default `end`. */
  checkIndicatorAlign?: Action.AddonAlign
}

/** A row that runs an action: a `List.ItemButton`. Compose its parts with the `ContextMenuItem*` aliases. */
function ContextMenuItem({
  variant = 'ghost',
  size,
  ...props
}: ContextMenuPrimitive.Item.Props & ContextMenuItemOwnProps): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Item
      nativeButton
      render={<List.ItemButton variant={variant} size={size} />}
      {...props}
    />
  );
}

function ContextMenuSub(props: ContextMenuPrimitive.SubmenuRoot.Props): React.JSX.Element {
  return <ContextMenuPrimitive.SubmenuRoot {...props} />;
}

function ContextMenuSubTrigger({
  children,
  variant = 'ghost',
  size,
  ...props
}: ContextMenuPrimitive.SubmenuTrigger.Props & ContextMenuItemOwnProps): React.JSX.Element {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      nativeButton
      render={<List.ItemButton variant={variant} size={size} />}
      {...props}
    >
      {children}
      <List.ItemAddon align="end"><Icon name="chevron-right" /></List.ItemAddon>
    </ContextMenuPrimitive.SubmenuTrigger>
  );
}

function ContextMenuSubPopup({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPopup>): React.JSX.Element {
  return (
    <ContextMenuPopup
      className={className}
      side="right"
      {...props}
    />
  );
}

function ContextMenuCheckboxItem({
  children,
  variant = 'ghost',
  size,
  checkIndicatorAlign = 'end',
  ...props
}: ContextMenuPrimitive.CheckboxItem.Props & ContextMenuCheckableItemOwnProps): React.JSX.Element {
  return (
    <ContextMenuPrimitive.CheckboxItem
      nativeButton
      render={<List.ItemButton variant={variant} size={size} />}
      {...props}
    >
      <List.ItemContent>{children}</List.ItemContent>
      <List.ItemAddon align={checkIndicatorAlign}>
        <ContextMenuPrimitive.CheckboxItemIndicator><Icon name="check" /></ContextMenuPrimitive.CheckboxItemIndicator>
      </List.ItemAddon>
    </ContextMenuPrimitive.CheckboxItem>
  );
}

function ContextMenuRadioGroup(props: ContextMenuPrimitive.RadioGroup.Props): React.JSX.Element {
  return <ContextMenuPrimitive.RadioGroup render={<List.Group />} {...props} />;
}

function ContextMenuRadioItem({
  children,
  variant = 'ghost',
  size,
  checkIndicatorAlign = 'end',
  ...props
}: ContextMenuPrimitive.RadioItem.Props & ContextMenuCheckableItemOwnProps): React.JSX.Element {
  return (
    <ContextMenuPrimitive.RadioItem
      nativeButton
      render={<List.ItemButton variant={variant} size={size} />}
      {...props}
    >
      <List.ItemContent>{children}</List.ItemContent>
      <List.ItemAddon align={checkIndicatorAlign}>
        <ContextMenuPrimitive.RadioItemIndicator><Icon name="check" /></ContextMenuPrimitive.RadioItemIndicator>
      </List.ItemAddon>
    </ContextMenuPrimitive.RadioItem>
  );
}

/** A line between rows. It bleeds to the menu edges. */
function ContextMenuSeparator(props: ContextMenuPrimitive.Separator.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Separator render={<Separator />} {...props} />;
}

/** A key hint at the end of a row. */
function ContextMenuShortcut({ children, ...props }: Action.Addon.Props): React.JSX.Element {
  return (
    <List.ItemAddon align="end" {...props}>
      <Kbd.Root>{children}</Kbd.Root>
    </List.ItemAddon>
  );
}

/** Aliases of the `List` parts (addon, icon, content, title, description) to compose a rich item. */
const ContextMenuItemAddon = List.ItemAddon;
const ContextMenuItemContent = List.ItemContent;
const ContextMenuItemTitle = List.ItemTitle;
const ContextMenuItemDescription = List.ItemDescription;
/** Temporary wrapper: `List.Icon` is flat, so the item addon is added here (removed in P8). */
function ContextMenuItemIcon(props: Icon.Props): React.JSX.Element {
  return (
    <List.ItemAddon align="start">
      <Icon {...props} />
    </List.ItemAddon>
  );
}

export {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuItemAddon,
  ContextMenuItemContent,
  ContextMenuItemDescription,
  ContextMenuItemIcon,
  ContextMenuItemTitle,
  ContextMenuLabel,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubPopup,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
};
