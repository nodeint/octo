'use client';

import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';
import * as React from 'react';

import type { ActionPaint, ApprovedActionPaint } from '../../lib/action';
import type { FieldWidth } from '../../lib/field-width';
import { Action } from '../action';
import { Button } from '../button';
import { Icon as IconBase } from '../icon';
import { Input as InputBase } from '../input';
import { InputGroup as InputGroupParts } from '../input-group';
import { List as ListParts } from '../list';
import { Separator as SeparatorBase } from '../separator';

/** The text in the search input, read with `useQuery`. */
const QueryContext = React.createContext('');

/** Ref for the chips row, passed to `Chips` and to `Positioner`'s `anchor` so the popup opens under the row. */
function useAnchor(): React.RefObject<HTMLDivElement | null> {
  return React.useRef<HTMLDivElement | null>(null);
}

/** The text in the search input of the nearest `Root`. */
function useQuery(): string {
  return React.use(QueryContext);
}

/** The root of a combobox. It tracks the input value, controlled or not, so `Combobox.useQuery` can read it. */
function Root<Value, Multiple extends boolean | undefined = false, Item = Value>({
  inputValue,
  defaultInputValue,
  onInputValueChange,
  ...props
}: Root.Props<Value, Multiple, Item>): React.JSX.Element {
  const [typed, setTyped] = React.useState(String(defaultInputValue ?? ''));
  const query = inputValue === undefined ? typed : String(inputValue);

  return (
    <QueryContext value={query}>
      <ComboboxPrimitive.Root
        inputValue={inputValue}
        defaultInputValue={defaultInputValue}
        onInputValueChange={(value, details) => {
          onInputValueChange?.(value, details);
          if (!details.isCanceled) {
            setTyped(value);
          }
        }}
        {...props}
      />
    </QueryContext>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Root.Props`
namespace Root {
  export type Props<Value, Multiple extends boolean | undefined = false, Item = Value> = ComboboxPrimitive.Root.Props<
    Value,
    Multiple,
    Item
  >;
}

function Value(props: Value.Props): React.JSX.Element {
  return <ComboboxPrimitive.Value {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Value.Props`
namespace Value {
  export type Props = ComboboxPrimitive.Value.Props;
}

/**
 * A bordered field that opens the popup. `render` replaces the field, and then `size`, `shape` and the paint props do
 * not apply. For the button inside an input group use `Combobox.InputTrigger`.
 */
function Trigger({
  size = 'md',
  shape = 'default',
  variant = 'outline',
  tone,
  emphasis,
  render,
  ...props
}: Trigger.Props): React.JSX.Element {
  const paint: ActionPaint = tone === undefined ? { variant } : { tone, emphasis };

  return (
    <ComboboxPrimitive.Trigger
      data-combobox="trigger"
      render={render ?? <Action.Root<'button'> render={<button />} size={size} shape={shape} {...paint} />}
      {...props}
      // The painted button needs its own default; Base UI keeps the one it adds to a custom `render`.
      {...(render === undefined && { type: props.type ?? 'button' })}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Trigger.Props`
namespace Trigger {
  export type Props = ComboboxPrimitive.Trigger.Props
    & ApprovedActionPaint
    & { size?: Button.Size, shape?: Button.Shape };
}

/** A muted glyph that lets presses through, a small chevron unless `render` replaces it. */
function Icon({ render, ...props }: Icon.Props): React.JSX.Element {
  return <ComboboxPrimitive.Icon data-combobox="icon" render={render ?? <IconBase name="chevron-down" size="sm" />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Icon.Props`
namespace Icon {
  export type Props = ComboboxPrimitive.Icon.Props;
}

/** The box of the input and its addons. The popup lines up with it. */
function InputGroup({
  disabled = false,
  variant = 'field',
  width,
  render,
  onMouseDown,
  ...props
}: InputGroup.Props): React.JSX.Element {
  return (
    <ComboboxPrimitive.InputGroup
      data-combobox="input-group"
      render={render ?? <InputGroupParts.Root variant={variant} width={width} />}
      // Base UI only reads `disabled` from the root, so a field disabled here would still open on a press in the group.
      onMouseDown={(event) => {
        if (disabled) {
          event.preventBaseUIHandler();
        }
        onMouseDown?.(event);
      }}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.InputGroup.Props`
namespace InputGroup {
  export type Props = ComboboxPrimitive.InputGroup.Props & {
    /** Keeps a press on the group from opening the popup. Also disable the `Input` and the buttons in it. */
    disabled?: boolean
    /**
     * The paint of the input group. `field` (default) paints like an `Input`;
     * `ghost` has no border, fill or focus ring.
     */
    variant?: InputGroupParts.Variant
    /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the input fills its parent. */
    width?: FieldWidth
  };
}

function Input({ render, ...props }: Input.Props): React.JSX.Element {
  return <ComboboxPrimitive.Input data-combobox="input" render={render ?? <InputBase />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Input.Props`
namespace Input {
  export type Props = ComboboxPrimitive.Input.Props;
}

/** The icon button inside an `InputGroup` that opens the popup. A `Combobox.Clear` beside it hides it. */
function InputTrigger({ render, ...props }: InputTrigger.Props): React.JSX.Element {
  return (
    <ComboboxPrimitive.Trigger
      data-combobox="input-trigger"
      data-combobox-pressed-reset=""
      render={render ?? <InputGroupParts.Button size="xs" shape="icon" variant="ghost" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.InputTrigger.Props`
namespace InputTrigger {
  export type Props = ComboboxPrimitive.Trigger.Props;
}

function Clear({ render, ...props }: Clear.Props): React.JSX.Element {
  return <ComboboxPrimitive.Clear data-combobox="clear" render={render ?? <InputGroupParts.Button variant="muted" size="xs" shape="icon" />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Clear.Props`
namespace Clear {
  export type Props = ComboboxPrimitive.Clear.Props;
}

function Chips({ width, render, ...props }: Chips.Props): React.JSX.Element {
  return (
    <ComboboxPrimitive.Chips
      data-combobox="chips"
      render={render ?? <InputGroupParts.Root variant="field" width={width} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Chips.Props`
namespace Chips {
  export type Props = ComboboxPrimitive.Chips.Props & React.RefAttributes<HTMLDivElement> & {
    /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the chips fill their parent. */
    width?: FieldWidth
  };
}

function Chip(props: Chip.Props): React.JSX.Element {
  return <ComboboxPrimitive.Chip data-combobox="chip" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Chip.Props`
namespace Chip {
  export type Props = ComboboxPrimitive.Chip.Props;
}

function ChipRemove({ render, ...props }: ChipRemove.Props): React.JSX.Element {
  return <ComboboxPrimitive.ChipRemove data-combobox="chip-remove" render={render ?? <Button variant="muted" size="xs" shape="icon" />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.ChipRemove.Props`
namespace ChipRemove {
  export type Props = ComboboxPrimitive.ChipRemove.Props;
}

/** A bare input in the `Chips` row, which paints the field for it. */
function ChipsInput(props: ChipsInput.Props): React.JSX.Element {
  return <ComboboxPrimitive.Input data-combobox="chips-input" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.ChipsInput.Props`
namespace ChipsInput {
  export type Props = ComboboxPrimitive.Input.Props;
}

function Portal(props: Portal.Props): React.JSX.Element {
  return <ComboboxPrimitive.Portal data-combobox="portal" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Portal.Props`
namespace Portal {
  export type Props = ComboboxPrimitive.Portal.Props;
}

function Positioner({
  side = 'bottom',
  sideOffset = 4,
  align = 'start',
  alignOffset = 0,
  anchor,
  ...props
}: Positioner.Props): React.JSX.Element {
  return (
    <ComboboxPrimitive.Positioner
      side={side}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      anchor={anchor}
      data-chips={!!anchor}
      data-combobox="positioner"
      data-floating="positioner"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Positioner.Props`
namespace Positioner {
  export type Props = ComboboxPrimitive.Positioner.Props;
}

function Popup(props: Popup.Props): React.JSX.Element {
  return <ComboboxPrimitive.Popup data-combobox="popup" data-field-size="md" data-floating="popup" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Popup.Props`
namespace Popup {
  export type Props = ComboboxPrimitive.Popup.Props;
}

/** The search, list and empty state, a `List.PopupContent`. Put it inside a `Combobox.Popup`. */
function Content({ width = 'anchor', ...props }: Content.Props): React.JSX.Element {
  return <ListParts.PopupContent data-combobox="content" width={width} overflowY="hidden" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Content.Props`
namespace Content {
  export type Props = ListParts.PopupContent.Props;
}

function List({ render, ...props }: List.Props): React.JSX.Element {
  return <ComboboxPrimitive.List data-combobox="list" render={render ?? <ListParts.Root gap="xs" />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.List.Props`
namespace List {
  export type Props = ComboboxPrimitive.List.Props;
}

function Item({ render, ...props }: Item.Props): React.JSX.Element {
  return <ComboboxPrimitive.Item data-combobox="item" render={render ?? <ListParts.Item />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Item.Props`
namespace Item {
  export type Props = ComboboxPrimitive.Item.Props;
}

/** The label of an item. To mark the matching text, compose `TextHighlight` inside it with `Combobox.useQuery`. */
function ItemText(props: ItemText.Props): React.JSX.Element {
  return <span data-combobox="item-text" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.ItemText.Props`
namespace ItemText {
  export type Props = React.ComponentProps<'span'>;
}

function ItemIndicator({ render, ...props }: ItemIndicator.Props): React.JSX.Element {
  return <ComboboxPrimitive.ItemIndicator data-combobox="item-indicator" render={render ?? <IconBase name="check" />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.ItemIndicator.Props`
namespace ItemIndicator {
  export type Props = ComboboxPrimitive.ItemIndicator.Props;
}

function Group({ render, ...props }: Group.Props): React.JSX.Element {
  return <ComboboxPrimitive.Group data-combobox="group" render={render ?? <ListParts.Group />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Group.Props`
namespace Group {
  export type Props = ComboboxPrimitive.Group.Props;
}

/** The title of a group. Compose a `List.GroupLabel` inside it. */
function GroupLabel({ render, ...props }: GroupLabel.Props): React.JSX.Element {
  return <ComboboxPrimitive.GroupLabel data-combobox="group-label" render={render ?? <ListParts.GroupHeader />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.GroupLabel.Props`
namespace GroupLabel {
  export type Props = ComboboxPrimitive.GroupLabel.Props;
}

function Collection(props: Collection.Props): React.JSX.Element {
  return <ComboboxPrimitive.Collection {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Collection.Props`
namespace Collection {
  export type Props = ComboboxPrimitive.Collection.Props;
}

function Empty(props: Empty.Props): React.JSX.Element {
  return <ComboboxPrimitive.Empty data-combobox="empty" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Empty.Props`
namespace Empty {
  export type Props = ComboboxPrimitive.Empty.Props;
}

function Separator({ render, ...props }: Separator.Props): React.JSX.Element {
  return <ComboboxPrimitive.Separator data-combobox="separator" render={render ?? <SeparatorBase />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Combobox.Separator.Props`
namespace Separator {
  export type Props = ComboboxPrimitive.Separator.Props;
}

export {
  Chip,
  ChipRemove,
  Chips,
  ChipsInput,
  Clear,
  Collection,
  Content,
  Empty,
  Group,
  GroupLabel,
  Icon,
  Input,
  InputGroup,
  InputTrigger,
  Item,
  ItemIndicator,
  ItemText,
  List,
  Popup,
  Portal,
  Positioner,
  Root,
  Separator,
  Trigger,
  useAnchor,
  useQuery,
  Value,
};
