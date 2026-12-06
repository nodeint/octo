'use client';

import { ContextMenu as ContextMenuPrimitive } from '@base-ui/react/context-menu';
import * as React from 'react';

import { menuItemPaint,type MenuItemVariant } from '../../lib/menu-item';
import { cn } from '../../lib/utils';
import { Box, type BoxSize } from '../box/Box';
import { Icon } from '../icon/Icon';

function ContextMenu({ ...props }: ContextMenuPrimitive.Root.Props): React.JSX.Element {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />;
}

function ContextMenuPortal({ ...props }: ContextMenuPrimitive.Portal.Props): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />
  );
}

function ContextMenuTrigger({
  className,
  ...props
}: ContextMenuPrimitive.Trigger.Props): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Trigger
      data-slot="context-menu-trigger"
      className={cn('menu-context-trigger', className)}
      {...props}
    />
  );
}

type ContextMenuContentProps = React.ComponentProps<'div'> & {
  /** A step of the box size scale. Omitted, the menu is as wide as its items. */
  width?: BoxSize
}

/** The column of items, painted as an elevated base surface. Put it inside a `ContextMenuPopup`, around the items. */
function ContextMenuContent({ className, width = 'sm', ...props }: ContextMenuContentProps): React.JSX.Element {
  return (
    <Box
      data-slot="context-menu-content"
      tone="base"
      emphasis="surface-elevate"
      width={width}
      p="sm"
      radius="md"
      shadow="floating"
      bordered={true}
      className={cn('menu-content', className)}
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

function ContextMenuGroup({
  className,
  ...props
}: ContextMenuPrimitive.Group.Props): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Group
      data-slot="context-menu-group"
      className={cn('menu-group', className)}
      {...props}
    />
  );
}

function ContextMenuLabel({
  className,
  inset,
  ...props
}: ContextMenuPrimitive.GroupLabel.Props & {
  inset?: boolean
}): React.JSX.Element {
  return (
    <ContextMenuPrimitive.GroupLabel
      data-slot="context-menu-label"
      data-inset={inset}
      className={cn('menu-label', className)}
      {...props}
    />
  );
}

/** A row that runs an action. `destructive` marks one that removes something. */
function ContextMenuItem({
  className,
  inset,
  variant = 'ghost',
  ...props
}: ContextMenuPrimitive.Item.Props & {
  inset?: boolean
  variant?: MenuItemVariant
}): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-inset={inset}
      data-paint={menuItemPaint(variant)}
      className={cn('menu-item', className)}
      {...props}
    />
  );
}

function ContextMenuSub({ ...props }: ContextMenuPrimitive.SubmenuRoot.Props): React.JSX.Element {
  return (
    <ContextMenuPrimitive.SubmenuRoot data-slot="context-menu-sub" {...props} />
  );
}

function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: ContextMenuPrimitive.SubmenuTrigger.Props & {
  inset?: boolean
}): React.JSX.Element {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-slot="context-menu-sub-trigger"
      data-inset={inset}
      className={cn('menu-item menu-sub-trigger', className)}
      {...props}
    >
      {children}
      <Icon name="chevron-right" className="menu-chevron" />
    </ContextMenuPrimitive.SubmenuTrigger>
  );
}

function ContextMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPopup>): React.JSX.Element {
  return (
    <ContextMenuPopup
      data-slot="context-menu-sub-content"
      className={cn('menu-sub-content', className)}
      side="right"
      {...props}
    />
  );
}

function ContextMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: ContextMenuPrimitive.CheckboxItem.Props & {
  inset?: boolean
}): React.JSX.Element {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      data-inset={inset}
      className={cn('menu-item menu-checkable', className)}
      checked={checked}
      {...props}
    >
      <span className="menu-indicator">
        <ContextMenuPrimitive.CheckboxItemIndicator>
          <Icon name="check" />
        </ContextMenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  );
}

function ContextMenuRadioGroup({
  className,
  ...props
}: ContextMenuPrimitive.RadioGroup.Props): React.JSX.Element {
  return (
    <ContextMenuPrimitive.RadioGroup
      data-slot="context-menu-radio-group"
      className={cn('menu-group', className)}
      {...props}
    />
  );
}

function ContextMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: ContextMenuPrimitive.RadioItem.Props & {
  inset?: boolean
}): React.JSX.Element {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      data-inset={inset}
      className={cn('menu-item menu-checkable', className)}
      {...props}
    >
      <span className="menu-indicator">
        <ContextMenuPrimitive.RadioItemIndicator>
          <Icon name="check" />
        </ContextMenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  );
}

function ContextMenuSeparator({
  className,
  inset,
  ...props
}: ContextMenuPrimitive.Separator.Props & {
  /** Keeps the line inside the menu padding instead of bleeding to the edges. */
  inset?: boolean
}): React.JSX.Element {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      data-inset={inset}
      className={cn('menu-separator', className)}
      {...props}
    />
  );
}

function ContextMenuShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>): React.JSX.Element {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn('menu-shortcut', className)}
      {...props}
    />
  );
}

export {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
};
