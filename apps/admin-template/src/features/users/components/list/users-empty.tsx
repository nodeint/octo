import { Banner } from '@workspace/ds/banner';
import { Button } from '@workspace/ds/button';
import { Empty } from '@workspace/ds/empty';
import { Icon } from '@workspace/ds/icon';

/** `framed` draws the dashed border; leave it out inside a container that has a border of its own. */
export function NoUsers({ onAdd, framed }: { onAdd: () => void, framed: boolean }): React.JSX.Element {
  return (
    <Empty.Root bordered={false} radius={framed ? 'lg' : '0'} width="full">
      <Empty.Media size="md"><Icon name="users" /></Empty.Media>
      <Empty.Header>
        <Empty.Title>No users yet</Empty.Title>
        <Empty.Description>Invite the first person to give them access to the admin.</Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <Button onClick={onAdd}><Icon name="plus" /> Add user</Button>
      </Empty.Content>
    </Empty.Root>
  );
}

export function NoMatchingUsers({ onClear }: { onClear: () => void }): React.JSX.Element {
  return (
    <Empty.Root bordered={false} width="full" py="2xl">
      <Empty.Media size="md"><Icon name="search" /></Empty.Media>
      <Empty.Header>
        <Empty.Title>No users match</Empty.Title>
        <Empty.Description>Try a different search, or remove a filter.</Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <Button variant="outline" onClick={onClear}>Clear filters</Button>
      </Empty.Content>
    </Empty.Root>
  );
}

export function LoadFailed({ onRetry }: { onRetry: () => void }): React.JSX.Element {
  return (
    <Banner.Root variant="destructive">
      <Banner.Icon><Icon name="triangle-alert" /></Banner.Icon>
      <Banner.Content>
        <Banner.Title>Could not load users</Banner.Title>
        <Banner.Description>The user service did not respond. Try again in a moment.</Banner.Description>
      </Banner.Content>
      <Banner.Action>
        <Button variant="outline" onClick={onRetry}><Icon name="refresh-cw" /> Retry</Button>
      </Banner.Action>
    </Banner.Root>
  );
}
