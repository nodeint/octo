'use client';

import { DirectionProvider } from '@base-ui/react/direction-provider';
import { Select as SelectPrimitive } from '@base-ui/react/select';
import * as React from 'react';

import type { FieldWidth } from '../../lib/field-width';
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
  ListPopupContent,
  type ListPopupContentProps,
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
  return <SelectPrimitive.Group data-slot="select-group" data-select="group" render={<ListGroup />} {...props} />;
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props): React.JSX.Element {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      data-select="value"
      className={className}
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
      data-select="trigger"
      data-field-size={size ?? selectSize}
      data-field-width={width}
      data-field-control="root"
      className={className}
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

/**
 * The select surface in a portal, placed against the trigger. Compose a `SelectContent` inside it.
 * It opens below the trigger. `alignItemWithTrigger` moves the popup so the chosen item's text sits over
 * the trigger's value; the popup then overhangs the trigger by the difference of their insets.
 */
function SelectPopup({
  className,
  side = 'bottom',
  sideOffset = 4,
  align = 'start',
  alignOffset = 0,
  alignItemWithTrigger = false,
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
        data-floating="positioner"
      >
        <SelectPrimitive.Popup
          data-slot="select-popup"
          data-select="popup"
          data-field-size={size}
          data-align-trigger={alignItemWithTrigger}
          data-floating="popup"
          className={className}
          {...props}
        />
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

type SelectContentProps = ListPopupContentProps

/** The column of items with scroll buttons, a `ListPopupContent`. Put it inside a `SelectPopup`. */
function SelectContent({ className, children, width = 'anchor', style, ...props }: SelectContentProps): React.JSX.Element {
  return (
    <ListPopupContent
      data-slot="select-content"
      data-select="content"
      width={width}
      overflowY="hidden"
      className={className}
      // The popup caps the height and the list scrolls, so the content fills the popup instead of capping itself.
      style={{ maxHeight: 'none', ...style }}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.List render={<List gap="xs" data-select="list" />}>{children}</SelectPrimitive.List>
      <SelectScrollDownButton />
    </ListPopupContent>
  );
}

/** The title of a group, in a `ListGroupHeader`. */
function SelectLabel({ children, ...props }: SelectPrimitive.GroupLabel.Props): React.JSX.Element {
  return (
    <SelectPrimitive.GroupLabel data-slot="select-label" data-select="label" render={<ListGroupHeader />} {...props}>
      <ListGroupLabel>{children}</ListGroupLabel>
    </SelectPrimitive.GroupLabel>
  );
}

function SelectItem({ children, ...props }: SelectPrimitive.Item.Props): React.JSX.Element {
  return (
    <SelectPrimitive.Item data-slot="select-item" data-select="item" render={<ListItem />} {...props}>
      <ListItemContent>
        <SelectPrimitive.ItemText render={<ListItemTitle />}>{children}</SelectPrimitive.ItemText>
      </ListItemContent>
      <ListItemAddon align="end" data-slot="select-item-indicator" data-select="item-indicator">
        <SelectPrimitive.ItemIndicator render={<Icon name="check" />} />
      </ListItemAddon>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator(props: SelectPrimitive.Separator.Props): React.JSX.Element {
  return <SelectPrimitive.Separator data-slot="select-separator" data-select="separator" render={<Separator />} {...props} />;
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>): React.JSX.Element {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      data-edge="top"
      data-scroll="button"
      data-select="scroll-button"
      className={className}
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
      data-scroll="button"
      data-select="scroll-button"
      className={className}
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
