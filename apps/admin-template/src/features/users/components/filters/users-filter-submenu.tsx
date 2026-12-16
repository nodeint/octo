import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Overflow } from '@workspace/ds/overflow';
import { Text } from '@workspace/ds/text';

import type { SelectOption } from '../../shared/option-select';

type UsersFilterSubmenuProps<Value extends string> = {
  /** The `value` of the `Overflow.Item` this submenu stands for. */
  item: string
  label: string
  options: readonly SelectOption<Value>[]
  value: Value
  onValueChange: (value: Value) => void
};

/** A filter as a row of the overflow menu: it shows the current value and opens the options in a submenu. */
export function UsersFilterSubmenu<Value extends string>({
  item,
  label,
  options,
  value,
  onValueChange,
}: UsersFilterSubmenuProps<Value>): React.JSX.Element {
  return (
    <DropdownMenu.SubmenuRoot>
      <Overflow.MenuItem value={item} render={<DropdownMenu.SubmenuTrigger />}>
        <List.ItemContent><List.ItemTitle>{label}</List.ItemTitle></List.ItemContent>
        <List.ItemAddon align="end">
          <Text>{options.find((option) => option.value === value)?.label}</Text>
          <Icon name="chevron-right" />
        </List.ItemAddon>
      </Overflow.MenuItem>
      <DropdownMenu.Portal>
        <DropdownMenu.Positioner>
          <DropdownMenu.Popup>
            <DropdownMenu.Content>
              <DropdownMenu.RadioGroup
                value={value}
                onValueChange={(next: unknown) => {
                  const selected = options.find((option) => option.value === next);
                  if (selected === undefined) {
                    throw new Error(`Unknown option for filter "${item}": ${String(next)}`);
                  }
                  onValueChange(selected.value);
                }}
              >
                {options.map((option) => (
                  <DropdownMenu.RadioItem key={option.value} value={option.value} closeOnClick>
                    <List.ItemContent><List.ItemTitle>{option.label}</List.ItemTitle></List.ItemContent>
                    <List.ItemAddon align="end">
                      <DropdownMenu.RadioItemIndicator><Icon name="check" /></DropdownMenu.RadioItemIndicator>
                    </List.ItemAddon>
                  </DropdownMenu.RadioItem>
                ))}
              </DropdownMenu.RadioGroup>
            </DropdownMenu.Content>
          </DropdownMenu.Popup>
        </DropdownMenu.Positioner>
      </DropdownMenu.Portal>
    </DropdownMenu.SubmenuRoot>
  );
}
