import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Select } from '@workspace/ds/select';

export type SelectOption<Value extends string> = Readonly<{ label: string, value: Value }>;

type OptionSelectProps<Value extends string> = {
  options: readonly SelectOption<Value>[]
  value: Value
  onValueChange: (value: Value) => void
  'aria-label'?: string
  id?: string
  name?: string
  width?: Select.Trigger.Props['width']
  size?: Select.Trigger.Props['size']
  disabled?: boolean
};

/** A select with a trigger, the usual popup and one item per option. */
export function OptionSelect<Value extends string>({
  options,
  value,
  onValueChange,
  width,
  size,
  disabled,
  ...triggerProps
}: OptionSelectProps<Value>): React.JSX.Element {
  return (
    <Select.Root
      items={options}
      value={value}
      name={triggerProps.name}
      disabled={disabled}
      onValueChange={(next) => {
        if (next !== null) {
          onValueChange(next);
        }
      }}
    >
      <Select.Trigger width={width} size={size} id={triggerProps.id} aria-label={triggerProps['aria-label']}>
        <Select.Value />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup>
            <Select.Content>
              <Select.List>
                {options.map((option) => (
                  <Select.Item key={option.value} value={option.value}>
                    <List.ItemContent>
                      <Select.ItemText>{option.label}</Select.ItemText>
                    </List.ItemContent>
                    <List.ItemAddon align="end">
                      <Select.ItemIndicator />
                    </List.ItemAddon>
                  </Select.Item>
                ))}
              </Select.List>
              <Select.ScrollDownArrow><Icon name="chevron-down" /></Select.ScrollDownArrow>
            </Select.Content>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
