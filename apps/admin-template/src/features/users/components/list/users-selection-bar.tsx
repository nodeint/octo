import { Dock } from '@workspace/ds/dock';
import { Icon } from '@workspace/ds/icon';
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
    <Dock.Root open={selectedCount > 0}>
      <Toolbar.Root aria-label="Selected users" size="lg" contrast>
        <Toolbar.Text>{`${selectedCount} selected`}</Toolbar.Text>
        <Toolbar.Button onClick={onSelectAll}>Select all</Toolbar.Button>
        <Toolbar.Separator bleed />
        <Toolbar.Menu>
          <Toolbar.Button value="disable" onClick={onDisable}>
            <Icon name="octagon-x" />
            Disable
          </Toolbar.Button>
          <Toolbar.Button value="delete" tone="destructive" emphasis="control-ghost" onClick={onDelete}>
            <Icon name="trash-2" />
            Delete
          </Toolbar.Button>
          <Toolbar.MenuTrigger aria-label="More actions" />
          <Toolbar.MenuContent side="top">
            <Toolbar.MenuButton value="disable" onClick={onDisable}>
              <Icon name="octagon-x" />
              Disable
            </Toolbar.MenuButton>
            <Toolbar.MenuButton value="delete" tone="destructive" emphasis="control-ghost" onClick={onDelete}>
              <Icon name="trash-2" />
              Delete
            </Toolbar.MenuButton>
          </Toolbar.MenuContent>
        </Toolbar.Menu>
        <Toolbar.Separator bleed />
        <Toolbar.Button shape="icon" aria-label="Clear selection" onClick={onClear}><Icon name="x" /></Toolbar.Button>
      </Toolbar.Root>
    </Dock.Root>
  );
}
