'use client';

import { DirectionProvider } from '@base-ui/react/direction-provider';
import { Select as SelectPrimitive } from '@base-ui/react/select';
import * as React from 'react';

import type { FieldWidth } from '../../lib/field-width';
import { Control } from '../control';
import { Icon as IconBase } from '../icon';
import { List as ListParts } from '../list';
import { Separator as SeparatorBase } from '../separator';

/** The size the trigger and the popup share, so the popup lines up with the trigger (see `Select.css`). */
const SizeContext = React.createContext<Control.Size>('md');

function Root<Value, Multiple extends boolean | undefined = false>({
  size = 'md',
  dir,
  ...props
}: Root.Props<Value, Multiple>): React.JSX.Element {
  const root = (
    <SizeContext.Provider value={size}>
      <SelectPrimitive.Root {...props} />
    </SizeContext.Provider>
  );
  return dir ? <DirectionProvider direction={dir}>{root}</DirectionProvider> : root;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.Root.Props`
namespace Root {
  export type Props<Value, Multiple extends boolean | undefined = false> =
    SelectPrimitive.Root.Props<Value, Multiple> & {
      /** The field size of the trigger and the popup. One step of the control scale. */
      size?: Control.Size
      /**
       * The reading direction. Base UI aligns the chosen item with the trigger from this value,
       * not from a `dir` attribute, so set it here as well as on the trigger and popup.
       */
      dir?: 'ltr' | 'rtl'
    };
}

function Value(props: Value.Props): React.JSX.Element {
  return <SelectPrimitive.Value data-select="value" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.Value.Props`
namespace Value {
  export type Props = SelectPrimitive.Value.Props;
}

function Trigger({ size, width = 'hug', render, ...props }: Trigger.Props): React.JSX.Element {
  const rootSize = React.useContext(SizeContext);
  return (
    <Control.Field<typeof SelectPrimitive.Trigger>
      render={<SelectPrimitive.Trigger data-select="trigger" render={render} />}
      size={size ?? rootSize}
      width={width}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.Trigger.Props`
namespace Trigger {
  export type Props = SelectPrimitive.Trigger.Props & {
    /** Overrides the size of the `Select.Root`. The popup keeps the size of the root. */
    size?: Control.Size
    /** hug = label width (default). full = fill the parent wrapper. A step of the box size scale fixes the width. */
    width?: FieldWidth
  };
}

/** The glyph of the trigger, a chevron unless `render` replaces it. */
function Icon({ render, ...props }: Icon.Props): React.JSX.Element {
  return <SelectPrimitive.Icon data-select="icon" render={render ?? <IconBase name="chevron-down" />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.Icon.Props`
namespace Icon {
  export type Props = SelectPrimitive.Icon.Props;
}

function Portal(props: Portal.Props): React.JSX.Element {
  return <SelectPrimitive.Portal data-select="portal" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.Portal.Props`
namespace Portal {
  export type Props = SelectPrimitive.Portal.Props;
}

/**
 * Places the popup below the trigger. `alignItemWithTrigger` moves the popup so the chosen item's text sits over
 * the trigger's value; the popup then overhangs the trigger by the difference of their insets.
 */
function Positioner({
  side = 'bottom',
  sideOffset = 4,
  align = 'start',
  alignOffset = 0,
  alignItemWithTrigger = false,
  ...props
}: Positioner.Props): React.JSX.Element {
  return (
    <SelectPrimitive.Positioner
      side={side}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      alignItemWithTrigger={alignItemWithTrigger}
      data-align-trigger={alignItemWithTrigger}
      data-select="positioner"
      data-popup="positioner"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.Positioner.Props`
namespace Positioner {
  export type Props = SelectPrimitive.Positioner.Props;
}

function Popup(props: Popup.Props): React.JSX.Element {
  const size = React.useContext(SizeContext);
  return <SelectPrimitive.Popup data-select="popup" data-control-size={size} data-popup="popup" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.Popup.Props`
namespace Popup {
  export type Props = SelectPrimitive.Popup.Props;
}

/** The column of scroll arrows and `Select.List`, a `List.PopupContent`. Put it inside a `Select.Popup`. */
function Content({ width = 'anchor', style, ...props }: Content.Props): React.JSX.Element {
  return (
    <ListParts.PopupContent
      data-select="content"
      width={width}
      overflowY="hidden"
      // The popup caps the height and the list scrolls, so the content fills the popup instead of capping itself.
      style={{ maxHeight: 'none', ...style }}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.Content.Props`
namespace Content {
  export type Props = ListParts.PopupContent.Props;
}

function List({ render, ...props }: List.Props): React.JSX.Element {
  return <SelectPrimitive.List data-select="list" render={render ?? <ListParts.Root gap="xs" />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.List.Props`
namespace List {
  export type Props = SelectPrimitive.List.Props;
}

function Group({ render, ...props }: Group.Props): React.JSX.Element {
  return <SelectPrimitive.Group data-select="group" render={render ?? <ListParts.Group />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.Group.Props`
namespace Group {
  export type Props = SelectPrimitive.Group.Props;
}

/** The title of a group. Compose a `List.GroupLabel` inside it. */
function GroupLabel({ render, ...props }: GroupLabel.Props): React.JSX.Element {
  return <SelectPrimitive.GroupLabel data-select="group-label" render={render ?? <ListParts.GroupHeader />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.GroupLabel.Props`
namespace GroupLabel {
  export type Props = SelectPrimitive.GroupLabel.Props;
}

function Item({ render, ...props }: Item.Props): React.JSX.Element {
  return <SelectPrimitive.Item data-select="item" render={render ?? <ListParts.Item />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.Item.Props`
namespace Item {
  export type Props = SelectPrimitive.Item.Props;
}

function ItemText({ render, ...props }: ItemText.Props): React.JSX.Element {
  return <SelectPrimitive.ItemText data-select="item-text" render={render ?? <ListParts.ItemTitle />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.ItemText.Props`
namespace ItemText {
  export type Props = SelectPrimitive.ItemText.Props;
}

function ItemIndicator({ render, ...props }: ItemIndicator.Props): React.JSX.Element {
  return <SelectPrimitive.ItemIndicator data-select="item-indicator" render={render ?? <IconBase name="check" />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.ItemIndicator.Props`
namespace ItemIndicator {
  export type Props = SelectPrimitive.ItemIndicator.Props;
}

function Separator({ render, ...props }: Separator.Props): React.JSX.Element {
  return <SelectPrimitive.Separator data-select="separator" render={render ?? <SeparatorBase />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.Separator.Props`
namespace Separator {
  export type Props = SelectPrimitive.Separator.Props;
}

function ScrollUpArrow(props: ScrollUpArrow.Props): React.JSX.Element {
  return <SelectPrimitive.ScrollUpArrow data-edge="top" data-scroll="button" data-select="scroll-up-arrow" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.ScrollUpArrow.Props`
namespace ScrollUpArrow {
  export type Props = SelectPrimitive.ScrollUpArrow.Props;
}

function ScrollDownArrow(props: ScrollDownArrow.Props): React.JSX.Element {
  return <SelectPrimitive.ScrollDownArrow data-edge="bottom" data-scroll="button" data-select="scroll-down-arrow" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Select.ScrollDownArrow.Props`
namespace ScrollDownArrow {
  export type Props = SelectPrimitive.ScrollDownArrow.Props;
}

export type SelectOption<Value extends string> = Readonly<{ label: string, value: Value }>;

export type SelectProps<Value extends string> = Readonly<{
  /** The choices, one item each, in order. */
  options: readonly SelectOption<Value>[]
  value: Value
  onValueChange: (value: Value) => void
  'aria-label'?: string
  id?: string
  name?: string
  /** hug = label width (default). full = fill the parent wrapper. */
  width?: Trigger.Props['width']
  size?: Control.Size
  disabled?: boolean
}>;

/** A select with a trigger, the usual popup and one item per option. The parts below compose a custom one. */
function SelectField<Value extends string>({
  options,
  value,
  onValueChange,
  name,
  id,
  'aria-label': ariaLabel,
  width,
  size,
  disabled,
}: SelectProps<Value>): React.JSX.Element {
  return (
    <Root
      items={options}
      value={value}
      name={name}
      disabled={disabled}
      onValueChange={(next) => {
        if (next !== null) {
          onValueChange(next);
        }
      }}
    >
      <Trigger width={width} size={size} id={id} aria-label={ariaLabel}>
        <Value />
        <Icon />
      </Trigger>
      <Portal>
        <Positioner>
          <Popup>
            <Content>
              <List>
                {options.map((option) => (
                  <Item key={option.value} value={option.value}>
                    <ListParts.ItemContent>
                      <ItemText>{option.label}</ItemText>
                    </ListParts.ItemContent>
                    <ListParts.ItemAddon align="end">
                      <ItemIndicator />
                    </ListParts.ItemAddon>
                  </Item>
                ))}
              </List>
              <ScrollDownArrow><IconBase name="chevron-down" /></ScrollDownArrow>
            </Content>
          </Popup>
        </Positioner>
      </Portal>
    </Root>
  );
}

/**
 * `<Select options={...} value onValueChange />`, with the parts as properties: `Select.Root`, `Select.Trigger`, …
 * A custom popup composes the parts; the component above is the common case.
 */
export const Select = Object.assign(SelectField, {
  Content,
  Group,
  GroupLabel,
  Icon,
  Item,
  ItemIndicator,
  ItemText,
  List,
  Popup,
  Portal,
  Positioner,
  Root,
  ScrollDownArrow,
  ScrollUpArrow,
  Separator,
  Trigger,
  Value,
});
