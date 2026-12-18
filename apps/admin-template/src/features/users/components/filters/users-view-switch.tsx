import { Icon } from '@workspace/ds/icon';
import { Toggle } from '@workspace/ds/toggle';
import { ToggleGroup } from '@workspace/ds/toggle-group';

import { isUsersView, type UsersView } from '../../model/user-view';

type UsersViewSwitchProps = Readonly<{
  view: UsersView
  onViewChange: (view: UsersView) => void
}>;

/** Two toggles that change the list between the table and the cards. One of them is always pressed. */
export function UsersViewSwitch({ view, onViewChange }: UsersViewSwitchProps): React.JSX.Element {
  return (
    <ToggleGroup<UsersView>
      aria-label="View"
      value={[view]}
      onValueChange={([next]: readonly unknown[]) => {
        // Pressing the active toggle reports no value.
        if (isUsersView(next)) {
          onViewChange(next);
        }
      }}
    >
      <Toggle value="table" shape="icon" aria-label="Table view"><Icon name="list" /></Toggle>
      <Toggle value="grid" shape="icon" aria-label="Grid view"><Icon name="grid" /></Toggle>
    </ToggleGroup>
  );
}
