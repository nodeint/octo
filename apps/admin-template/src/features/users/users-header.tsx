import { Breadcrumb } from '@workspace/ds/breadcrumb';
import { Button } from '@workspace/ds/button';
import { Header } from '@workspace/ds/header';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';
import { Link } from 'react-router';

/** The path to the page and its title, with the button that adds a user when `onAdd` is given. */
export function UsersHeader({ onAdd }: { onAdd?: () => void }): React.JSX.Element {
  return (
    <Stack gap="md">
      <Breadcrumb.Root>
        <Breadcrumb.List>
          <Breadcrumb.Item>
            <Breadcrumb.Link render={<Link to="/admin" />}>Admin</Breadcrumb.Link>
          </Breadcrumb.Item>
          <Breadcrumb.Separator />
          <Breadcrumb.Item>
            <Breadcrumb.Page>Users</Breadcrumb.Page>
          </Breadcrumb.Item>
        </Breadcrumb.List>
      </Breadcrumb.Root>
      <Header.Root size="lg">
        <Header.Content>
          <Header.Title>Users</Header.Title>
          <Header.Description>Manage who can access the admin, and what they can do.</Header.Description>
        </Header.Content>
        {onAdd === undefined
          ? null
          : (
              <Header.Action>
                <Button onClick={onAdd}><Icon name="plus" /> Add user</Button>
              </Header.Action>
            )}
      </Header.Root>
    </Stack>
  );
}
