import { Button } from '@workspace/ds/button';
import { Empty } from '@workspace/ds/empty';
import { Icon } from '@workspace/ds/icon';

import { LoadFailed as LoadFailedBanner } from '../../../components/load-failed';

export function NoPlans({ onAdd, isBusy }: { onAdd: () => void, isBusy: boolean }): React.JSX.Element {
  return (
    <Empty.Root radius="lg" width="full">
      <Empty.Media size="md"><Icon name="tag" /></Empty.Media>
      <Empty.Header>
        <Empty.Title>No plans yet</Empty.Title>
        <Empty.Description>Create a plan so organizations have something to subscribe to.</Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <Button disabled={isBusy} onClick={onAdd}><Icon name="plus" /> New plan</Button>
      </Empty.Content>
    </Empty.Root>
  );
}

export function NoMatchingPlans({ onShowAll }: { onShowAll: () => void }): React.JSX.Element {
  return (
    <Empty.Root bordered={false} width="full" py="2xl">
      <Empty.Media size="md"><Icon name="search" /></Empty.Media>
      <Empty.Header>
        <Empty.Title>No plans match</Empty.Title>
        <Empty.Description>No plan has this status. Show all plans instead.</Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <Button variant="outline" onClick={onShowAll}>Show all</Button>
      </Empty.Content>
    </Empty.Root>
  );
}

export function LoadFailed({ onRetry }: { onRetry: () => void }): React.JSX.Element {
  return (
    <LoadFailedBanner
      title="Could not load plans"
      description="The plan service did not respond. Try again in a moment."
      onRetry={onRetry}
    />
  );
}
