'use client';

import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import * as React from 'react';

import { type ApprovedActionPaint, withDefaultVariant } from '../../lib/action';
import type { MenuItemVariant } from '../../lib/menu-item';
import { cn } from '../../lib/utils';
import { Action } from '../action';
import { Button } from '../button';
import { Icon } from '../icon';
import { List } from '../list';
import { Separator } from '../separator';

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props): React.JSX.Element {
  return <MenuPrimitive.Root {...props} />;
}

function DropdownMenuPortal({ ...props }: MenuPrimitive.Portal.Props): React.JSX.Element {
  return <MenuPrimitive.Portal {...props} />;
}

type DropdownMenuTriggerProps = MenuPrimitive.Trigger.Props & ApprovedActionPaint & {
  size?: Button.Size
  shape?: Button.Shape
}

/**
 * A native-button trigger (`nativeButton`, Base UI's default) takes the `Button` skin.
 * Pass `nativeButton={false}` when `render` supplies a non-button element.
 * Attributes from a parent `render` merge after these, so `Toolbar.Button` and `Button` keep their own.
 */
function DropdownMenuTrigger({
  className,
  style,
  size = 'md',
  shape = 'default',
  nativeButton = true,
  render,
  ...props
}: DropdownMenuTriggerProps): React.JSX.Element {
  if (!nativeButton) {
    return (
      <MenuPrimitive.Trigger
        nativeButton={false}
        className={className}
        style={style}
        render={render}
        {...props}
      />
    );
  }
  return (
    <Action.Root<'button'>
      size={size}
      shape={shape}
      render={<MenuPrimitive.Trigger nativeButton className={cn('button', className)} style={style} render={render} />}
      {...withDefaultVariant(props, 'secondary')}
    />
  );
}

/** The surface of the items, a `List.PopupContent`. Put it inside a `DropdownMenuPopup`, around the items. */
const DropdownMenuContent = List.PopupContent;

type DropdownMenuPopupProps = MenuPrimitive.Popup.Props &
  Pick<
    MenuPrimitive.Positioner.Props,
    'align' | 'alignOffset' | 'side' | 'sideOffset' | 'collisionAvoidance'
  >

/** The menu surface in a portal, placed against the trigger. Compose a `DropdownMenuContent` inside it. */
function DropdownMenuPopup({
  align = 'start',
  alignOffset = 0,
  side = 'bottom',
  sideOffset = 4,
  collisionAvoidance,
  className,
  ...props
}: DropdownMenuPopupProps): React.JSX.Element {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        data-floating="positioner"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
      >
        <MenuPrimitive.Popup
          data-floating="popup"
          className={className}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownMenuGroup(props: MenuPrimitive.Group.Props): React.JSX.Element {
  return <MenuPrimitive.Group render={<List.Group />} {...props} />;
}

/** The title of a group, in a `List.GroupHeader`. */
function DropdownMenuLabel({ children, ...props }: MenuPrimitive.GroupLabel.Props): React.JSX.Element {
  return (
    <MenuPrimitive.GroupLabel render={<List.GroupHeader />} {...props}>
      <List.GroupLabel>{children}</List.GroupLabel>
    </MenuPrimitive.GroupLabel>
  );
}

type DropdownMenuItemOwnProps = {
  /** `destructive` marks an action that removes something. Default `ghost`. */
  variant?: MenuItemVariant
  size?: Action.Size
}

type DropdownMenuCheckableItemOwnProps = DropdownMenuItemOwnProps & {
  /** The end of the row the check indicator sits at. Default `end`. */
  checkIndicatorAlign?: Action.AddonAlign
}

/** A row that runs an action: a `List.ItemButton`. Compose its parts with the `DropdownMenuItem*` aliases. */
function DropdownMenuItem({
  variant = 'ghost',
  size,
  ...props
}: MenuPrimitive.Item.Props & DropdownMenuItemOwnProps): React.JSX.Element {
  return (
    <MenuPrimitive.Item
      nativeButton
      render={<List.ItemButton variant={variant} size={size} />}
      {...props}
    />
  );
}

function DropdownMenuSub(props: MenuPrimitive.SubmenuRoot.Props): React.JSX.Element {
  return <MenuPrimitive.SubmenuRoot {...props} />;
}

function DropdownMenuSubTrigger({
  children,
  variant = 'ghost',
  size,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & DropdownMenuItemOwnProps): React.JSX.Element {
  return (
    <MenuPrimitive.SubmenuTrigger
      nativeButton
      render={<List.ItemButton variant={variant} size={size} />}
      {...props}
    >
      {children}
      <List.ItemAddon align="end"><Icon name="chevron-right" /></List.ItemAddon>
    </MenuPrimitive.SubmenuTrigger>
  );
}

function DropdownMenuSubPopup({
  align = 'start',
  alignOffset = -3,
  side = 'right',
  sideOffset = 0,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPopup>): React.JSX.Element {
  return (
    <DropdownMenuPopup
      className={className}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

function DropdownMenuCheckboxItem({
  children,
  variant = 'ghost',
  size,
  checkIndicatorAlign = 'end',
  ...props
}: MenuPrimitive.CheckboxItem.Props & DropdownMenuCheckableItemOwnProps): React.JSX.Element {
  return (
    <MenuPrimitive.CheckboxItem
      nativeButton
      render={<List.ItemButton variant={variant} size={size} />}
      {...props}
    >
      <List.ItemContent>{children}</List.ItemContent>
      <List.ItemAddon align={checkIndicatorAlign}>
        <MenuPrimitive.CheckboxItemIndicator><Icon name="check" /></MenuPrimitive.CheckboxItemIndicator>
      </List.ItemAddon>
    </MenuPrimitive.CheckboxItem>
  );
}

function DropdownMenuRadioGroup(props: MenuPrimitive.RadioGroup.Props): React.JSX.Element {
  return <MenuPrimitive.RadioGroup render={<List.Group />} {...props} />;
}

function DropdownMenuRadioItem({
  children,
  variant = 'ghost',
  size,
  checkIndicatorAlign = 'end',
  ...props
}: MenuPrimitive.RadioItem.Props & DropdownMenuCheckableItemOwnProps): React.JSX.Element {
  return (
    <MenuPrimitive.RadioItem
      nativeButton
      render={<List.ItemButton variant={variant} size={size} />}
      {...props}
    >
      <List.ItemContent>{children}</List.ItemContent>
      <List.ItemAddon align={checkIndicatorAlign}>
        <MenuPrimitive.RadioItemIndicator><Icon name="check" /></MenuPrimitive.RadioItemIndicator>
      </List.ItemAddon>
    </MenuPrimitive.RadioItem>
  );
}

/** A line between rows. It bleeds to the menu edges. */
function DropdownMenuSeparator(props: MenuPrimitive.Separator.Props): React.JSX.Element {
  return <MenuPrimitive.Separator render={<Separator />} {...props} />;
}

/** A key hint at the end of a row. */
function DropdownMenuShortcut({ style, ...props }: Action.Addon.Props): React.JSX.Element {
  return <List.ItemAddon align="end" style={{ marginInlineStart: 'auto', ...style }} {...props} />;
}

/** Aliases of the `List` parts (addon, icon, content, title, description) to compose a rich item. */
const DropdownMenuItemAddon = List.ItemAddon;
const DropdownMenuItemContent = List.ItemContent;
const DropdownMenuItemTitle = List.ItemTitle;
const DropdownMenuItemDescription = List.ItemDescription;
/** Temporary wrapper: `List.Icon` is flat, so the item addon is added here (removed in P8). */
function DropdownMenuItemIcon(props: Icon.Props): React.JSX.Element {
  return (
    <List.ItemAddon align="start">
      <Icon {...props} />
    </List.ItemAddon>
  );
}

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuItemAddon,
  DropdownMenuItemContent,
  DropdownMenuItemDescription,
  DropdownMenuItemIcon,
  DropdownMenuItemTitle,
  DropdownMenuLabel,
  DropdownMenuPopup,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubPopup,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
};
