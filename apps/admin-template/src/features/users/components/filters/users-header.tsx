import { Button } from '@workspace/ds/button';
import { Header } from '@workspace/ds/header';
import { Icon } from '@workspace/ds/icon';

/** The page title, with the button that adds a user when `onAdd` is given. */
export function UsersHeader({ onAdd }: { onAdd?: () => void }): React.JSX.Element {
  return (
    <Header.Root size="lg">
        <Header.Content>
          <Header.Title>Users</Header.Title>
          <Header.Description>Manage who can access the admin, and what they can do.</Header.Description>
        </Header.Content>
        {onAdd === undefined
          ? null
          : (
              <Header.Action position='sticky' top="0">
                <Button onClick={onAdd}><Icon name="plus" /> Add user</Button>
              </Header.Action>
            )}
      </Header.Root>
  );
}
