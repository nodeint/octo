import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Select } from '@workspace/ds/select';

type SelectSurfaceProps = {
  children: React.ReactNode
  alignItemWithTrigger?: boolean
  dir?: 'ltr' | 'rtl'
};

/** The popup of a select: the scroll arrows around the list. */
export function SelectSurface({ children, alignItemWithTrigger, dir }: SelectSurfaceProps): React.JSX.Element {
  return (
    <Select.Portal>
      <Select.Positioner alignItemWithTrigger={alignItemWithTrigger}>
        <Select.Popup dir={dir}>
          <Select.Content>
            <Select.ScrollUpArrow><Icon name="chevron-up" /></Select.ScrollUpArrow>
            <Select.List>{children}</Select.List>
            <Select.ScrollDownArrow><Icon name="chevron-down" /></Select.ScrollDownArrow>
          </Select.Content>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  );
}

/** A row with its label and the check of the chosen item. */
export function SelectOption({ children, ...props }: React.ComponentProps<typeof Select.Item>): React.JSX.Element {
  return (
    <Select.Item {...props}>
      <List.ItemContent>
        <Select.ItemText>{children}</Select.ItemText>
      </List.ItemContent>
      <List.ItemAddon align="end">
        <Select.ItemIndicator />
      </List.ItemAddon>
    </Select.Item>
  );
}

export function SelectGroupTitle({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <Select.GroupLabel>
      <List.GroupLabel>{children}</List.GroupLabel>
    </Select.GroupLabel>
  );
}
