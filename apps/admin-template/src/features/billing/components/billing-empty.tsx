import { Empty } from '@workspace/ds/empty';
import { Icon } from '@workspace/ds/icon';

import { LoadFailed as LoadFailedBanner } from '../../../components/load-failed';
import { NoMatchingRows } from '../../../components/no-matching-rows';

type EmptyKind = 'subscriptions' | 'invoices';

function NoBilling({ kind }: { kind: EmptyKind }): React.JSX.Element {
  return (
    <Empty.Root bordered={false} width="full">
      <Empty.Media size="md"><Icon name={kind === 'subscriptions' ? 'building' : 'file-text'} /></Empty.Media>
      <Empty.Header>
        <Empty.Title>{kind === 'subscriptions' ? 'No subscriptions yet' : 'No invoices yet'}</Empty.Title>
        <Empty.Description>
          {kind === 'subscriptions'
            ? 'A subscription appears here when an organization is created.'
            : 'Invoices appear here once a subscription is billed.'}
        </Empty.Description>
      </Empty.Header>
    </Empty.Root>
  );
}

function NoMatchingBilling({ kind, onClear }: { kind: EmptyKind, onClear: () => void }): React.JSX.Element {
  return <NoMatchingRows title={`No ${kind} match`} onClear={onClear} />;
}

type BillingEmptyProps = Readonly<{ kind: EmptyKind, hasFilters: boolean, onClear: () => void }>;

/** Filtered-empty when a filter hides every row, otherwise empty. */
export function BillingEmpty({ kind, hasFilters, onClear }: BillingEmptyProps): React.JSX.Element {
  return hasFilters ? <NoMatchingBilling kind={kind} onClear={onClear} /> : <NoBilling kind={kind} />;
}

export function LoadFailed({ onRetry }: { onRetry: () => void }): React.JSX.Element {
  return (
    <LoadFailedBanner
      title="Could not load billing"
      description="The billing service did not respond. Try again in a moment."
      onRetry={onRetry}
    />
  );
}
