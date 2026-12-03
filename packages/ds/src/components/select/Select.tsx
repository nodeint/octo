'use client';

import { Select as SelectPrimitive } from '@base-ui/react/select';
import * as React from 'react';

import { cn } from '../../lib/utils';

function ChevronIcon({ direction }: { direction: 'up' | 'down' }): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === 'down' ? 'm6 9 6 6 6-6' : 'm18 15-6-6-6 6'} />
    </svg>
  );
}

type SelectTriggerSize = 'xs' | 'sm' | 'md' | 'lg'
type SelectTriggerWidth = 'hug' | 'full'

/** The size the trigger and the popup share, so the popup lines up with the trigger (see `Select.css`). */
const SelectSizeContext = React.createContext<SelectTriggerSize>('md');

function Select<Value, Multiple extends boolean | undefined = false>({
  size = 'md',
  ...props
}: SelectPrimitive.Root.Props<Value, Multiple> & {
  /** The field size of the trigger and the popup. One step of the control scale. */
  size?: SelectTriggerSize
}): React.JSX.Element {
  return (
    <SelectSizeContext.Provider value={size}>
      <SelectPrimitive.Root {...props} />
    </SelectSizeContext.Provider>
  );
}

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props): React.JSX.Element {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn('menu-group', className)}
      {...props}
    />
  );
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
  /** hug = label width (default). full = fill the parent wrapper. */
  width?: SelectTriggerWidth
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
        render={<ChevronIcon direction="down" />}
      />
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  children,
  side = 'bottom',
  sideOffset = 4,
  align = 'start',
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    'align' | 'alignOffset' | 'side' | 'sideOffset' | 'alignItemWithTrigger'
  >): React.JSX.Element {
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
          data-slot="select-content"
          data-field-size={size}
          data-width="anchor"
          data-align-trigger={alignItemWithTrigger}
          className={cn('floating-content select-content', className)}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List className="menu-content menu-group">{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props): React.JSX.Element {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn('menu-label', className)}
      {...props}
    />
  );
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props): React.JSX.Element {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn('menu-row menu-checkable', className)}
      {...props}
    >
      <SelectPrimitive.ItemText className="select-item-text">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={<span className="menu-indicator" />}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props): React.JSX.Element {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn('menu-separator', className)}
      {...props}
    />
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>): React.JSX.Element {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        'select-scroll-button select-scroll-up-button',
        className
      )}
      {...props}
    >
      <ChevronIcon direction="up" />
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
      className={cn(
        'select-scroll-button select-scroll-down-button',
        className
      )}
      {...props}
    >
      <ChevronIcon direction="down" />
    </SelectPrimitive.ScrollDownArrow>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
export type { SelectTriggerSize };
