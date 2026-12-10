'use client';

import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import * as React from 'react';

import { type ApprovedActionPaint, withDefaultVariant } from '../../lib/action';
import type { MenuItemVariant } from '../../lib/menu-item';
import { cn } from '../../lib/utils';
import { Action, type ActionAddonAlign, type ActionAddonProps, type ActionSize } from '../action/Action';
import type { BoxSize } from '../box/Box';
import type { ButtonShape, ButtonSize } from '../button/Button';
import { Icon } from '../icon/Icon';
import {
  ListGroup,
  ListGroupHeader,
  ListGroupLabel,
  ListIcon,
  ListItemAddon,
  ListItemButton,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
} from '../list/List';
import { Separator } from '../separator/Separator';
import { Stack } from '../stack/Stack';

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props): React.JSX.Element {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuPortal({ ...props }: MenuPrimitive.Portal.Props): React.JSX.Element {
  return <MenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />;
}

type DropdownMenuTriggerProps = MenuPrimitive.Trigger.Props & ApprovedActionPaint & {
  size?: ButtonSize
  shape?: ButtonShape
}

/**
 * A native-button trigger (`nativeButton`, Base UI's default) takes the `Button` skin.
 * Pass `nativeButton={false}` when `render` supplies a non-button element.
 * Attributes from a parent `render` merge after these, so `ToolbarButton` and `Button` keep their own.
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
        data-slot="dropdown-menu-trigger"
        nativeButton={false}
        className={className}
        style={style}
        render={render}
        {...props}
      />
    );
  }
  return (
    <Action<'button'>
      data-slot="dropdown-menu-trigger"
      size={size}
      shape={shape}
      render={<MenuPrimitive.Trigger nativeButton className={cn('button', className)} style={style} render={render} />}
      {...withDefaultVariant(props, 'secondary')}
    />
  );
}

type DropdownMenuContentProps = React.ComponentProps<'div'> & {
  /** A step of the box size scale, or `anchor` for the width of the trigger. Default `sm`. */
  width?: BoxSize | 'anchor'
}

/** The column of items, painted as an elevated base surface. Put it inside a `DropdownMenuPopup`, around the items. */
function DropdownMenuContent({ width = 'sm', style, ...props }: DropdownMenuContentProps): React.JSX.Element {
  return (
    <Stack
      data-slot="dropdown-menu-content"
      tone="base"
      emphasis="surface-elevate"
      width={width === 'anchor' ? undefined : width}
      p="xs"
      gap="xs"
      radius="sm"
      shadow="floating"
      bordered={true}
      overflowY="auto"
      style={{
        maxHeight: 'min(var(--surface-h-lg), var(--available-height))',
        ...(width === 'anchor' ? { width: 'var(--anchor-width)', minWidth: 'var(--surface-w-sm)' } : undefined),
        ...style,
      }}
      {...props}
    />
  );
}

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
        className="floating-positioner"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-popup"
          className={cn('floating-content', className)}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownMenuGroup(props: MenuPrimitive.Group.Props): React.JSX.Element {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" render={<ListGroup />} {...props} />;
}

/** The title of a group, in a `ListGroupHeader`. */
function DropdownMenuLabel({ children, ...props }: MenuPrimitive.GroupLabel.Props): React.JSX.Element {
  return (
    <MenuPrimitive.GroupLabel data-slot="dropdown-menu-label" render={<ListGroupHeader />} {...props}>
      <ListGroupLabel>{children}</ListGroupLabel>
    </MenuPrimitive.GroupLabel>
  );
}

type DropdownMenuItemOwnProps = {
  /** `destructive` marks an action that removes something. Default `ghost`. */
  variant?: MenuItemVariant
  size?: ActionSize
}

type DropdownMenuCheckableItemOwnProps = DropdownMenuItemOwnProps & {
  /** The end of the row the check indicator sits at. Default `end`. */
  checkIndicatorAlign?: ActionAddonAlign
}

/** A row that runs an action: a `ListItemButton`. Compose its parts with the `DropdownMenuItem*` aliases. */
function DropdownMenuItem({
  variant = 'ghost',
  size,
  ...props
}: MenuPrimitive.Item.Props & DropdownMenuItemOwnProps): React.JSX.Element {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      nativeButton
      render={<ListItemButton variant={variant} size={size} />}
      {...props}
    />
  );
}

function DropdownMenuSub(props: MenuPrimitive.SubmenuRoot.Props): React.JSX.Element {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />;
}

function DropdownMenuSubTrigger({
  children,
  variant = 'ghost',
  size,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & DropdownMenuItemOwnProps): React.JSX.Element {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      nativeButton
      render={<ListItemButton variant={variant} size={size} />}
      {...props}
    >
      {children}
      <ListItemAddon align="end"><Icon name="chevron-right" /></ListItemAddon>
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
      data-slot="dropdown-menu-sub-content"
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
      data-slot="dropdown-menu-checkbox-item"
      nativeButton
      render={<ListItemButton variant={variant} size={size} />}
      {...props}
    >
      <ListItemContent>{children}</ListItemContent>
      <ListItemAddon align={checkIndicatorAlign} data-slot="dropdown-menu-checkbox-item-indicator">
        <MenuPrimitive.CheckboxItemIndicator><Icon name="check" /></MenuPrimitive.CheckboxItemIndicator>
      </ListItemAddon>
    </MenuPrimitive.CheckboxItem>
  );
}

function DropdownMenuRadioGroup(props: MenuPrimitive.RadioGroup.Props): React.JSX.Element {
  return <MenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" render={<ListGroup />} {...props} />;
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
      data-slot="dropdown-menu-radio-item"
      nativeButton
      render={<ListItemButton variant={variant} size={size} />}
      {...props}
    >
      <ListItemContent>{children}</ListItemContent>
      <ListItemAddon align={checkIndicatorAlign} data-slot="dropdown-menu-radio-item-indicator">
        <MenuPrimitive.RadioItemIndicator><Icon name="check" /></MenuPrimitive.RadioItemIndicator>
      </ListItemAddon>
    </MenuPrimitive.RadioItem>
  );
}

/** A line between rows. It bleeds to the menu edges. */
function DropdownMenuSeparator(props: MenuPrimitive.Separator.Props): React.JSX.Element {
  return <MenuPrimitive.Separator data-slot="dropdown-menu-separator" render={<Separator />} {...props} />;
}

/** A key hint at the end of a row. */
function DropdownMenuShortcut({ style, ...props }: ActionAddonProps): React.JSX.Element {
  return <ListItemAddon align="end" data-slot="dropdown-menu-shortcut" style={{ marginInlineStart: 'auto', ...style }} {...props} />;
}

/** Aliases of the `List` parts (addon, icon, content, title, description) to compose a rich item. */
const DropdownMenuItemAddon = ListItemAddon;
const DropdownMenuItemContent = ListItemContent;
const DropdownMenuItemTitle = ListItemTitle;
const DropdownMenuItemDescription = ListItemDescription;
const DropdownMenuItemIcon = ListIcon;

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
