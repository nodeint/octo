import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';

type UsersBulkActionsProps = {
  onDisable: () => void
  onDelete: () => void
  onClear: () => void
};

/** What can be done to the selected users at once. */
export function UsersBulkActions({ onDisable, onDelete, onClear }: UsersBulkActionsProps): React.JSX.Element {
  return (
    <>
      <Button size="sm" variant="outline" onClick={onDisable}>Disable</Button>
      <Button size="sm" variant="destructive" onClick={onDelete}><Icon name="trash-2" /> Delete</Button>
      <Button size="sm" variant="ghost" onClick={onClear}>Clear selection</Button>
    </>
  );
}
