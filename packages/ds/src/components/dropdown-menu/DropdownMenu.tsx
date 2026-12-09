'use client';

import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import * as React from 'react';

import { type ApprovedActionPaint, withDefaultVariant } from '../../lib/action';
import { menuItemPaint,type MenuItemVariant } from '../../lib/menu-item';
import { cn } from '../../lib/utils';
import { Action } from '../action/Action';
import { Box, type BoxSize } from '../box/Box';
import type { ButtonShape, ButtonSize } from '../button/Button';
import { Icon } from '../icon/Icon';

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
function DropdownMenuContent({ className, width = 'sm', ...props }: DropdownMenuContentProps): React.JSX.Element {
  return (
    <Box
      data-slot="dropdown-menu-content"
      tone="base"
      emphasis="surface-elevate"
      width={width === 'anchor' ? undefined : width}
      data-menu-width={width === 'anchor' ? 'anchor' : undefined}
      p="sm"
      radius="md"
      shadow="floating"
      bordered={true}
      className={cn(' menu-content', className)}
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

function DropdownMenuGroup({ className, ...props }: MenuPrimitive.Group.Props): React.JSX.Element {
  return (
    <MenuPrimitive.Group
      data-slot="dropdown-menu-group"
      className={cn('menu-group', className)}
      {...props}
    />
  );
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: MenuPrimitive.GroupLabel.Props & {
  inset?: boolean
}): React.JSX.Element {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn('menu-label', className)}
      {...props}
    />
  );
}

/** A row that runs an action. `destructive` marks one that removes something. */
function DropdownMenuItem({
  className,
  inset,
  variant = 'ghost',
  ...props
}: MenuPrimitive.Item.Props & {
  inset?: boolean
  variant?: MenuItemVariant
}): React.JSX.Element {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-paint={menuItemPaint(variant)}
      className={cn('menu-item', className)}
      {...props}
    />
  );
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props): React.JSX.Element {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />;
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & {
  inset?: boolean
}): React.JSX.Element {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn('menu-item menu-sub-trigger', className)}
      {...props}
    >
      {children}
      <Icon name="chevron-right" className="menu-chevron" />
    </MenuPrimitive.SubmenuTrigger>
  );
}

function DropdownMenuSubContent({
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
      className={cn('menu-sub-content', className)}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: MenuPrimitive.CheckboxItem.Props & {
  inset?: boolean
}): React.JSX.Element {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn('menu-item menu-checkable', className)}
      checked={checked}
      {...props}
    >
      <span
        className="menu-indicator"
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <MenuPrimitive.CheckboxItemIndicator>
          <Icon name="check" />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

function DropdownMenuRadioGroup({
  className,
  ...props
}: MenuPrimitive.RadioGroup.Props): React.JSX.Element {
  return (
    <MenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      className={cn('menu-group', className)}
      {...props}
    />
  );
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: MenuPrimitive.RadioItem.Props & {
  inset?: boolean
}): React.JSX.Element {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn('menu-item menu-checkable', className)}
      {...props}
    >
      <span
        className="menu-indicator"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <MenuPrimitive.RadioItemIndicator>
          <Icon name="check" />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  );
}

function DropdownMenuSeparator({
  className,
  inset,
  ...props
}: MenuPrimitive.Separator.Props & {
  /** Keeps the line inside the menu padding instead of bleeding to the edges. */
  inset?: boolean
}): React.JSX.Element {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      data-inset={inset}
      className={cn('menu-separator', className)}
      {...props}
    />
  );
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>): React.JSX.Element {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn('menu-shortcut', className)}
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPopup,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
};
