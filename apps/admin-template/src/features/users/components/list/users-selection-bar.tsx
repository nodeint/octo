import { Box } from '@workspace/ds/box';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { FloatingToolbar } from '@workspace/ds/floating-toolbar';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Overflow } from '@workspace/ds/overflow';
import { Text } from '@workspace/ds/text';
import { Toolbar } from '@workspace/ds/toolbar';

type UsersSelectionBarProps = Readonly<{
  selectedCount: number
  onSelectAll: () => void
  onDisable: () => void
  onDelete: () => void
  onClear: () => void
}>;

/** Floats over the list while users are selected, with what can be done to them at once. */
export function UsersSelectionBar(
  { selectedCount, onSelectAll, onDisable, onDelete, onClear }: UsersSelectionBarProps,
): React.JSX.Element {
  return (
    <FloatingToolbar.Root
      open={selectedCount > 0}
      aria-label="Selected users"
      size="lg"
      tone='base'
      emphasis='contrast'
    >
      <Box px="md"><Text variant="label" overflow="no-wrap">{`${selectedCount} selected`}</Text></Box>
      <Toolbar.Button variant="contrast" onClick={onSelectAll}>Select all</Toolbar.Button>
      <Toolbar.Separator bleed />
      <Overflow.Root>
        <Overflow.List render={<Toolbar.Group />}>
          <Overflow.Item
            value="disable"
            collapse={['menu']}
            render={<Toolbar.Button variant="contrast" onClick={onDisable} />}
          >
            <Icon name="octagon-x" />
            Disable
          </Overflow.Item>
          <Overflow.Item
            value="delete"
            collapse={['menu']}
            render={<Toolbar.Button variant="destructive-ghost" onClick={onDelete} />}
          >
            <Icon name="trash-2" />
            Delete
          </Overflow.Item>
          <Overflow.Menu>
            <DropdownMenu.Root>
              <Overflow.Trigger
                render={
                  <DropdownMenu.Trigger
                    render={<Toolbar.Button variant="contrast" shape="icon" aria-label="More actions" />}
                  />
                }
              >
                <Icon name="more-horizontal" />
              </Overflow.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Positioner side="top" align="end">
                  <DropdownMenu.Popup>
                    <DropdownMenu.Content emphasis="contrast">
                      <Overflow.MenuItem
                        value="disable"
                        render={<DropdownMenu.Item variant="contrast" onClick={onDisable} />}
                      >
                        <List.ItemAddon><Icon name="octagon-x" /></List.ItemAddon>
                        <List.ItemContent><List.ItemTitle>Disable</List.ItemTitle></List.ItemContent>
                      </Overflow.MenuItem>
                      <Overflow.MenuItem
                        value="delete"
                        render={<DropdownMenu.Item variant="destructive-ghost" onClick={onDelete} />}
                      >
                        <List.ItemAddon><Icon name="trash-2" /></List.ItemAddon>
                        <List.ItemContent><List.ItemTitle>Delete</List.ItemTitle></List.ItemContent>
                      </Overflow.MenuItem>
                    </DropdownMenu.Content>
                  </DropdownMenu.Popup>
                </DropdownMenu.Positioner>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </Overflow.Menu>
        </Overflow.List>
      </Overflow.Root>
      <Toolbar.Separator bleed/>
      <Toolbar.Button variant="contrast" shape="icon" aria-label="Clear selection" onClick={onClear}><Icon name="x" /></Toolbar.Button>
    </FloatingToolbar.Root>
  );
}
