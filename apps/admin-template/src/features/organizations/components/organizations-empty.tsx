import { Button } from '@workspace/ds/button';
import { Empty } from '@workspace/ds/empty';
import { Icon } from '@workspace/ds/icon';

import { LoadFailed as LoadFailedBanner } from '../../../components/load-failed';
import { NoMatchingRows } from '../../../components/no-matching-rows';

export function NoOrganizations({ onAdd, isBusy }: { onAdd: () => void, isBusy: boolean }): React.JSX.Element {
  return (
    <Empty.Root bordered={false} width="full">
      <Empty.Media size="md"><Icon name="building" /></Empty.Media>
      <Empty.Header>
        <Empty.Title>No organizations yet</Empty.Title>
        <Empty.Description>Create the first organization to give a customer a workspace.</Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <Button disabled={isBusy} onClick={onAdd}><Icon name="plus" /> New organization</Button>
      </Empty.Content>
    </Empty.Root>
  );
}

export function NoMatchingOrganizations({ onClear }: { onClear: () => void }): React.JSX.Element {
  return <NoMatchingRows title="No organizations match" onClear={onClear} />;
}

export function LoadFailed({ onRetry }: { onRetry: () => void }): React.JSX.Element {
  return (
    <LoadFailedBanner
      title="Could not load organizations"
      description="The organization service did not respond. Try again in a moment."
      onRetry={onRetry}
    />
  );
}
