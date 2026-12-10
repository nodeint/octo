'use client';

import { DirectionProvider } from '@base-ui/react/direction-provider';
import { Select as SelectPrimitive } from '@base-ui/react/select';
import * as React from 'react';

import type { FieldWidth } from '../../lib/field-width';
import { cn } from '../../lib/utils';
import { Box, type BoxSize } from '../box/Box';
import { Icon } from '../icon/Icon';
import {
  List,
  ListGroup,
  ListGroupHeader,
  ListGroupLabel,
  ListItem,
  ListItemAddon,
  ListItemContent,
  ListItemTitle,
} from '../list/List';
import { Separator } from '../separator/Separator';

type SelectTriggerSize = 'xs' | 'sm' | 'md' | 'lg'

/** The size the trigger and the popup share, so the popup lines up with the trigger (see `Select.css`). */
const SelectSizeContext = React.createContext<SelectTriggerSize>('md');

function Select<Value, Multiple extends boolean | undefined = false>({
  size = 'md',
  dir,
  ...props
}: SelectPrimitive.Root.Props<Value, Multiple> & {
  /** The field size of the trigger and the popup. One step of the control scale. */
  size?: SelectTriggerSize
  /**
   * The reading direction. Base UI aligns the chosen item with the trigger from this value, not from a `dir` attribute,
   * so set it here as well as on the trigger and popup.
   */
  dir?: 'ltr' | 'rtl'
}): React.JSX.Element {
  const root = (
    <SelectSizeContext.Provider value={size}>
      <SelectPrimitive.Root {...props} />
    </SelectSizeContext.Provider>
  );
  return dir ? <DirectionProvider direction={dir}>{root}</DirectionProvider> : root;
}

function SelectGroup(props: SelectPrimitive.Group.Props): React.JSX.Element {
  return <SelectPrimitive.Group data-slot="select-group" render={<ListGroup />} {...props} />;
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props): React.JSX.Element {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn('select-value', className)}
      {...props}
    />
  );
}

function SelectTrigger({
  className,
  size,
  width = 'hug',
  children,
  ...props
}: SelectPrimitive.Trigger.Props & {
  /** Overrides the size of the `Select`. The popup keeps the size of the `Select`. */
  size?: SelectTriggerSize
  /** hug = label width (default). full = fill the parent wrapper. A step of the box size scale fixes the width. */
  width?: FieldWidth
}): React.JSX.Element {
  const selectSize = React.useContext(SelectSizeContext);
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-field-size={size ?? selectSize}
      data-field-width={width}
      className={cn('field-control', className)}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={<Icon name="chevron-down" />}
      />
    </SelectPrimitive.Trigger>
  );
}

type SelectPopupProps = SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    'align' | 'alignOffset' | 'side' | 'sideOffset' | 'alignItemWithTrigger'
  >

/** The select surface in a portal, placed against the trigger. Compose a `SelectContent` inside it. */
function SelectPopup({
  className,
  side = 'bottom',
  sideOffset = 4,
  align = 'start',
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: SelectPopupProps): React.JSX.Element {
  const size = React.useContext(SelectSizeContext);
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="floating-positioner"
      >
        <SelectPrimitive.Popup
          data-slot="select-popup"
          data-field-size={size}
          data-align-trigger={alignItemWithTrigger}
          className={cn('floating-content select-popup', className)}
          {...props}
        />
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

type SelectContentProps = React.ComponentProps<'div'> & {
  /** A step of the box size scale. Omitted, the content is as wide as the trigger. */
  width?: BoxSize
}

/** The column of items with scroll buttons, as an elevated base surface. Put it inside a `SelectPopup`. */
function SelectContent({ className, children, width, ...props }: SelectContentProps): React.JSX.Element {
  return (
    <Box
      data-slot="select-content"
      tone="base"
      emphasis="surface-elevate"
      width={width}
      p="sm"
      radius="md"
      shadow="floating"
      bordered={true}
      className={cn('select-content', className)}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.List render={<List gap="xs" className="select-list" />}>{children}</SelectPrimitive.List>
      <SelectScrollDownButton />
    </Box>
  );
}

/** The title of a group, in a `ListGroupHeader`. */
function SelectLabel({ children, ...props }: SelectPrimitive.GroupLabel.Props): React.JSX.Element {
  return (
    <SelectPrimitive.GroupLabel data-slot="select-label" render={<ListGroupHeader />} {...props}>
      <ListGroupLabel>{children}</ListGroupLabel>
    </SelectPrimitive.GroupLabel>
  );
}

function SelectItem({ children, ...props }: SelectPrimitive.Item.Props): React.JSX.Element {
  return (
    <SelectPrimitive.Item data-slot="select-item" render={<ListItem />} {...props}>
      <ListItemContent>
        <SelectPrimitive.ItemText render={<ListItemTitle />}>{children}</SelectPrimitive.ItemText>
      </ListItemContent>
      <ListItemAddon align="end" data-slot="select-item-indicator">
        <SelectPrimitive.ItemIndicator render={<Icon name="check" />} />
      </ListItemAddon>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator(props: SelectPrimitive.Separator.Props): React.JSX.Element {
  return <SelectPrimitive.Separator data-slot="select-separator" render={<Separator />} {...props} />;
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>): React.JSX.Element {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      data-edge="top"
      className={cn('scroll-button select-scroll-button', className)}
      {...props}
    >
      <Icon name="chevron-up" />
    </SelectPrimitive.ScrollUpArrow>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>): React.JSX.Element {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      data-edge="bottom"
      className={cn('scroll-button select-scroll-button', className)}
      {...props}
    >
      <Icon name="chevron-down" />
    </SelectPrimitive.ScrollDownArrow>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
export type { SelectTriggerSize };
