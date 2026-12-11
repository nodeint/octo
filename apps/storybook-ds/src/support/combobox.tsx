import { Combobox } from '@workspace/ds/combobox';
import { Icon } from '@workspace/ds/icon';
import { InputGroup } from '@workspace/ds/input-group';
import { List } from '@workspace/ds/list';

type ComboboxFieldProps = Combobox.Input.Props & {
  showClear?: boolean
  width?: Combobox.InputGroup.Props['width']
};

/** A search field with the button that opens the list. `children` are more addons of the group. */
export function ComboboxField(
  { children, disabled, showClear, width, ...props }: ComboboxFieldProps,
): React.JSX.Element {
  return (
    <Combobox.InputGroup disabled={disabled} width={width}>
      <Combobox.Input disabled={disabled} {...props} />
      <InputGroup.Addon align="inline-end">
        <Combobox.InputTrigger disabled={disabled}>
          <Combobox.Icon />
        </Combobox.InputTrigger>
        {showClear ? <Combobox.Clear disabled={disabled}><Icon name="x" /></Combobox.Clear> : null}
      </InputGroup.Addon>
      {children}
    </Combobox.InputGroup>
  );
}

type ComboboxSurfaceProps = {
  children: React.ReactNode
  anchor?: Combobox.Positioner.Props['anchor']
  dir?: 'ltr' | 'rtl'
};

export function ComboboxSurface({ children, anchor, dir }: ComboboxSurfaceProps): React.JSX.Element {
  return (
    <Combobox.Portal>
      <Combobox.Positioner anchor={anchor}>
        <Combobox.Popup dir={dir}>
          <Combobox.Content>{children}</Combobox.Content>
        </Combobox.Popup>
      </Combobox.Positioner>
    </Combobox.Portal>
  );
}

/** A row with its label and the check of a picked item. */
export function ComboboxOption({ children, ...props }: Combobox.Item.Props): React.JSX.Element {
  return (
    <Combobox.Item {...props}>
      <List.ItemContent>{children}</List.ItemContent>
      <List.ItemAddon align="end">
        <Combobox.ItemIndicator />
      </List.ItemAddon>
    </Combobox.Item>
  );
}

export function ComboboxGroupTitle({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <Combobox.GroupLabel>
      <List.GroupLabel>{children}</List.GroupLabel>
    </Combobox.GroupLabel>
  );
}
