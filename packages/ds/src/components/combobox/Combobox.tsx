'use client';

import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';
import * as React from 'react';

import { type ApprovedActionPaint, withDefaultVariant } from '../../lib/action';
import type { FieldWidth } from '../../lib/field-width';
import { cn } from '../../lib/utils';
import { Action } from '../action/Action';
import { Box, type BoxSize } from '../box/Box';
import { Button, type ButtonShape, type ButtonSize } from '../button/Button';
import { Icon } from '../icon/Icon';
import { Input } from '../input/Input';
import { InputGroup, InputGroupAddon, InputGroupButton, type InputGroupVariant } from '../input-group/InputGroup';
import { List, ListGroup, ListGroupHeader, ListGroupLabel, ListItem, ListItemAddon, ListItemContent } from '../list/List';
import { Separator } from '../separator/Separator';
import { TextHighlight } from '../text-highlight/TextHighlight';

/** The text in the search input, shared with `ComboboxItemText` so it can mark the matching part. */
const ComboboxQueryContext = React.createContext('');

/**
 * The root of a combobox. It tracks the input value, controlled or not, so `ComboboxItemText` can highlight it.
 */
function Combobox<Value, Multiple extends boolean | undefined = false, Item = Value>({
  inputValue,
  defaultInputValue,
  onInputValueChange,
  ...props
}: ComboboxPrimitive.Root.Props<Value, Multiple, Item>): React.JSX.Element {
  const [typed, setTyped] = React.useState(String(defaultInputValue ?? ''));
  const query = inputValue === undefined ? typed : String(inputValue);

  return (
    <ComboboxQueryContext value={query}>
      <ComboboxPrimitive.Root
        inputValue={inputValue}
        defaultInputValue={defaultInputValue}
        onInputValueChange={(value, details) => {
          setTyped(value);
          onInputValueChange?.(value, details);
        }}
        {...props}
      />
    </ComboboxQueryContext>
  );
}

/**
 * Ref for the chips row, passed to `ComboboxChips` and to `ComboboxContent`'s `anchor`
 * so the popup opens under the row.
 */
function useComboboxAnchor(): React.RefObject<HTMLDivElement | null> {
  return React.useRef<HTMLDivElement | null>(null);
}

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props): React.JSX.Element {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}

function ComboboxTrigger({
  className,
  style,
  size = 'md',
  shape = 'default',
  children,
  render,
  ...props
}: ComboboxPrimitive.Trigger.Props
  & ApprovedActionPaint
  & { size?: ButtonSize, shape?: ButtonShape }): React.JSX.Element {
  return (
    <Action<'button'>
      data-slot="combobox-trigger"
      size={size}
      shape={shape}
      render={<ComboboxPrimitive.Trigger className={cn('button', className)} style={style} render={render} />}
      {...withDefaultVariant(props, 'outline')}
    >
      {children}
      <Icon name="chevron-down" size="sm" className="combobox-icon-muted" />
    </Action>
  );
}

function ComboboxClear({ className, ...props }: ComboboxPrimitive.Clear.Props) {
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      render={<InputGroupButton variant="muted" size="xs" shape="icon" />}
      className={cn(className)}
      {...props}
    >
      <Icon name="x" className="combobox-icon" />
    </ComboboxPrimitive.Clear>
  );
}

function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  variant = 'field',
  width,
  ...props
}: ComboboxPrimitive.Input.Props & {
  showTrigger?: boolean
  showClear?: boolean
  /**
   * The paint of the input group. `field` (default) paints like an `Input`;
   * `ghost` has no border, fill or focus ring.
   */
  variant?: InputGroupVariant
  /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the input fills its parent. */
  width?: FieldWidth
}): React.JSX.Element {
  return (
    <ComboboxPrimitive.InputGroup
      render={<InputGroup variant={variant} width={width} />}
      className={className}
      // Base UI only reads `disabled` from the root, so a field disabled here would still open on a press in the group.
      onMouseDown={(event) => {
        if (disabled) {
          event.preventBaseUIHandler();
        }
      }}
    >
      <ComboboxPrimitive.Input
        render={<Input disabled={disabled} />}
        {...props}
      />
      <InputGroupAddon align="inline-end">
        {showTrigger ? (
          <InputGroupButton
            size="xs" 
            shape="icon"
            variant="ghost"
            // ComboboxTrigger is a bordered field; inside the input the trigger is the group's icon button.
            render={<ComboboxPrimitive.Trigger />}
            data-slot="input-group-button"
            className="combobox-pressed-reset"
            disabled={disabled}
          >
            <Icon name="chevron-down" size="sm" className="combobox-icon-muted" />
          </InputGroupButton>
        ) : null}
        {showClear ? <ComboboxClear disabled={disabled} /> : null}
      </InputGroupAddon>
      {children}
    </ComboboxPrimitive.InputGroup>
  );
}

/**
 * The search box at the top of a `ComboboxContent` popup, with a leading search icon. It is a ghost `ComboboxInput`
 * with no trigger, so the popup is the list and this is its filter.
 */
function ComboboxSearch({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxInput>, 'variant' | 'showTrigger'>): React.JSX.Element {
  return (
    <ComboboxInput
      data-slot="combobox-search"
      variant="ghost"
      showTrigger={false}
      className={cn('combobox-search', className)}
      {...props}
    >
      <InputGroupAddon align="inline-start">
        <Icon name="search" className="combobox-icon-muted" />
      </InputGroupAddon>
      {children}
    </ComboboxInput>
  );
}

function ComboboxChips({
  className,
  width,
  ...props
}: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> &
  ComboboxPrimitive.Chips.Props & {
    /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the chips fill their parent. */
    width?: FieldWidth
  }): React.JSX.Element {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      render={<InputGroup variant="field" width={width} />}
      className={cn('combobox-chips', className)}
      {...props}
    />
  );
}

function ComboboxChip({
  className,
  children,
  showRemove = true,
  ...props
}: ComboboxPrimitive.Chip.Props & {
  showRemove?: boolean
}): React.JSX.Element {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn('chip', 'combobox-chip', className)}
      {...props}
    >
      {children}
      {showRemove ? (
        <ComboboxPrimitive.ChipRemove
          render={<Button variant="muted" size="xs" shape="icon" />}
          className="combobox-chip-remove"
          data-slot="combobox-chip-remove"
        >
          <Icon name="x" className="combobox-icon" />
        </ComboboxPrimitive.ChipRemove>
      ) : null}
    </ComboboxPrimitive.Chip>
  );
}

function ComboboxChipsInput({
  className,
  ...props
}: ComboboxPrimitive.Input.Props): React.JSX.Element {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      className={cn('combobox-chips-input', className)}
      {...props}
    />
  );
}

type ComboboxPopupProps = ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    'side' | 'align' | 'sideOffset' | 'alignOffset' | 'anchor'
  >

/** The combobox surface in a portal, placed against the input. Compose a `ComboboxContent` inside it. */
function ComboboxPopup({
  className,
  side = 'bottom',
  sideOffset = 4,
  align = 'start',
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxPopupProps): React.JSX.Element {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="floating-positioner"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-popup"
          data-field-size="md"
          data-chips={!!anchor}
          className={cn('floating-content combobox-popup', className)}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

type ComboboxContentProps = React.ComponentProps<'div'> & {
  /** A step of the box size scale. Omitted, the content is as wide as the input. */
  width?: BoxSize
}

/** The search, list and empty state, as an elevated base surface. Put it inside a `ComboboxPopup`. */
function ComboboxContent({ className, width, ...props }: ComboboxContentProps): React.JSX.Element {
  return (
    <Box
      data-slot="combobox-content"
      tone="base"
      emphasis="surface-elevate"
      width={width}
      p="sm"
      radius="md"
      shadow="floating"
      bordered={true}
      className={cn('combobox-content', className)}
      {...props}
    />
  );
}

function ComboboxList(props: ComboboxPrimitive.List.Props): React.JSX.Element {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      render={<List gap="xs" className="combobox-list" />}
      {...props}
    />
  );
}

function ComboboxItem({ children, ...props }: ComboboxPrimitive.Item.Props): React.JSX.Element {
  return (
    <ComboboxPrimitive.Item data-slot="combobox-item" render={<ListItem />} {...props}>
      <ListItemContent>{children}</ListItemContent>
      <ListItemAddon align="end" data-slot="combobox-item-indicator">
        <ComboboxPrimitive.ItemIndicator render={<Icon name="check" />} />
      </ListItemAddon>
    </ComboboxPrimitive.Item>
  );
}

/**
 * The label of a `ComboboxItem`, with the part that matches the search input marked.
 * A child that is not a string renders as is.
 */
function ComboboxItemText({
  className,
  children,
  ...props
}: React.ComponentProps<'span'>): React.JSX.Element {
  const query = React.use(ComboboxQueryContext);

  return (
    <span data-slot="combobox-item-text" className={cn('combobox-item-text', className)} {...props}>
      {typeof children === 'string' ? <TextHighlight text={children} query={query} /> : children}
    </span>
  );
}

function ComboboxGroup(props: ComboboxPrimitive.Group.Props): React.JSX.Element {
  return <ComboboxPrimitive.Group data-slot="combobox-group" render={<ListGroup />} {...props} />;
}

/** The title of a group, in a `ListGroupHeader`. */
function ComboboxLabel({ children, ...props }: ComboboxPrimitive.GroupLabel.Props): React.JSX.Element {
  return (
    <ComboboxPrimitive.GroupLabel data-slot="combobox-label" render={<ListGroupHeader />} {...props}>
      <ListGroupLabel>{children}</ListGroupLabel>
    </ComboboxPrimitive.GroupLabel>
  );
}

function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props): React.JSX.Element {
  return (
    <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />
  );
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props): React.JSX.Element {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        'combobox-empty',
        className
      )}
      {...props}
    />
  );
}

function ComboboxSeparator(props: ComboboxPrimitive.Separator.Props): React.JSX.Element {
  return <ComboboxPrimitive.Separator data-slot="combobox-separator" render={<Separator />} {...props} />;
}

export {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxPopup,
  ComboboxSearch,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
};
