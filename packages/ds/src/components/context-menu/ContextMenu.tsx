'use client';

import { ContextMenu as ContextMenuPrimitive } from '@base-ui/react/context-menu';
import * as React from 'react';

import type { MenuItemVariant } from '../../lib/menu-item';
import { cn } from '../../lib/utils';
import type { ActionAddonAlign, ActionAddonProps, ActionSize } from '../action/Action';
import type { BoxSize } from '../box/Box';
import { Icon } from '../icon/Icon';
import { Kbd } from '../kbd/Kbd';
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

function ContextMenu({ ...props }: ContextMenuPrimitive.Root.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />;
}

function ContextMenuPortal({ ...props }: ContextMenuPrimitive.Portal.Props): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />
  );
}

function ContextMenuTrigger({
  style,
  ...props
}: ContextMenuPrimitive.Trigger.Props): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Trigger
      data-slot="context-menu-trigger"
      style={{ userSelect: 'none', ...style }}
      {...props}
    />
  );
}

type ContextMenuContentProps = React.ComponentProps<'div'> & {
  /** A step of the box size scale. Default `sm`. */
  width?: BoxSize
}

/** The column of items, painted as an elevated base surface. Put it inside a `ContextMenuPopup`, around the items. */
function ContextMenuContent({ width = 'sm', style, ...props }: ContextMenuContentProps): React.JSX.Element {
  return (
    <Stack
      data-slot="context-menu-content"
      tone="base"
      emphasis="surface-elevate"
      width={width}
      p="xs"
      gap="xs"
      radius="sm"
      shadow="floating"
      bordered={true}
      {...props}
    />
  );
}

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
        className="floating-positioner"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        anchor={anchor}
        positionMethod={positionMethod}
      >
        <ContextMenuPrimitive.Popup
          data-slot="context-menu-popup"
          className={cn('floating-content', className)}
          {...props}
        />
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  );
}

function ContextMenuGroup(props: ContextMenuPrimitive.Group.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Group data-slot="context-menu-group" render={<ListGroup />} {...props} />;
}

/** The title of a group, in a `ListGroupHeader`. */
function ContextMenuLabel({ children, ...props }: ContextMenuPrimitive.GroupLabel.Props): React.JSX.Element {
  return (
    <ContextMenuPrimitive.GroupLabel data-slot="context-menu-label" render={<ListGroupHeader />} {...props}>
      <ListGroupLabel>{children}</ListGroupLabel>
    </ContextMenuPrimitive.GroupLabel>
  );
}

type ContextMenuItemOwnProps = {
  /** `destructive` marks an action that removes something. Default `ghost`. */
  variant?: MenuItemVariant
  size?: ActionSize
}

type ContextMenuCheckableItemOwnProps = ContextMenuItemOwnProps & {
  /** The end of the row the check indicator sits at. Default `end`. */
  checkIndicatorAlign?: ActionAddonAlign
}

/** A row that runs an action: a `ListItemButton`. Compose its parts with the `ContextMenuItem*` aliases. */
function ContextMenuItem({
  variant = 'ghost',
  size,
  ...props
}: ContextMenuPrimitive.Item.Props & ContextMenuItemOwnProps): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      nativeButton
      render={<ListItemButton variant={variant} size={size} />}
      {...props}
    />
  );
}

function ContextMenuSub(props: ContextMenuPrimitive.SubmenuRoot.Props): React.JSX.Element {
  return <ContextMenuPrimitive.SubmenuRoot data-slot="context-menu-sub" {...props} />;
}

function ContextMenuSubTrigger({
  children,
  variant = 'ghost',
  size,
  ...props
}: ContextMenuPrimitive.SubmenuTrigger.Props & ContextMenuItemOwnProps): React.JSX.Element {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-slot="context-menu-sub-trigger"
      nativeButton
      render={<ListItemButton variant={variant} size={size} />}
      {...props}
    >
      {children}
      <ListItemAddon align="end"><Icon name="chevron-right" /></ListItemAddon>
    </ContextMenuPrimitive.SubmenuTrigger>
  );
}

function ContextMenuSubPopup({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPopup>): React.JSX.Element {
  return (
    <ContextMenuPopup
      data-slot="context-menu-sub-content"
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
      data-slot="context-menu-checkbox-item"
      nativeButton
      render={<ListItemButton variant={variant} size={size} />}
      {...props}
    >
      <ListItemContent>{children}</ListItemContent>
      <ListItemAddon align={checkIndicatorAlign} data-slot="context-menu-checkbox-item-indicator">
        <ContextMenuPrimitive.CheckboxItemIndicator><Icon name="check" /></ContextMenuPrimitive.CheckboxItemIndicator>
      </ListItemAddon>
    </ContextMenuPrimitive.CheckboxItem>
  );
}

function ContextMenuRadioGroup(props: ContextMenuPrimitive.RadioGroup.Props): React.JSX.Element {
  return <ContextMenuPrimitive.RadioGroup data-slot="context-menu-radio-group" render={<ListGroup />} {...props} />;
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
      data-slot="context-menu-radio-item"
      nativeButton
      render={<ListItemButton variant={variant} size={size} />}
      {...props}
    >
      <ListItemContent>{children}</ListItemContent>
      <ListItemAddon align={checkIndicatorAlign} data-slot="context-menu-radio-item-indicator">
        <ContextMenuPrimitive.RadioItemIndicator><Icon name="check" /></ContextMenuPrimitive.RadioItemIndicator>
      </ListItemAddon>
    </ContextMenuPrimitive.RadioItem>
  );
}

/** A line between rows. It bleeds to the menu edges. */
function ContextMenuSeparator(props: ContextMenuPrimitive.Separator.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Separator data-slot="context-menu-separator" render={<Separator />} {...props} />;
}

/** A key hint at the end of a row. */
function ContextMenuShortcut({ children, ...props }: ActionAddonProps): React.JSX.Element {
  return (
    <ListItemAddon align="end" data-slot="context-menu-shortcut" {...props}>
      <Kbd>{children}</Kbd>
    </ListItemAddon>
  );
}

/** Aliases of the `List` parts (addon, icon, content, title, description) to compose a rich item. */
const ContextMenuItemAddon = ListItemAddon;
const ContextMenuItemContent = ListItemContent;
const ContextMenuItemTitle = ListItemTitle;
const ContextMenuItemDescription = ListItemDescription;
const ContextMenuItemIcon = ListIcon;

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
