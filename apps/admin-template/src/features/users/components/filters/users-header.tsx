import { Affix } from '@workspace/ds/affix';
import { Button } from '@workspace/ds/button';
import { Header } from '@workspace/ds/header';
import { Icon } from '@workspace/ds/icon';
import { useMediaQuery } from '@workspace/ds/media-query';

/** The width from which the action pins; below it the action stays in the header. */
const MD_QUERY = '(min-width: 48rem)';

/** The page title, with the button that adds a user when `onAdd` is given. */
export function UsersHeader({ onAdd }: { onAdd?: () => void }): React.JSX.Element {
  const isMd = useMediaQuery(MD_QUERY);

  return (
    <Header.Root size="lg">
      <Header.Content>
        <Header.Title>Users</Header.Title>
        <Header.Description>Manage who can access the admin, and what they can do.</Header.Description>
      </Header.Content>
      {onAdd === undefined
        ? null
        : (
            <Header.Action>
              <Affix disabled={!isMd}>
                <Button onClick={onAdd}><Icon name="plus" /> Add user</Button>
              </Affix>
            </Header.Action>
          )}
    </Header.Root>
  );
}
