import { RowActionsMenu } from '../../../components/row-actions-menu';
import type { SubscriptionTarget } from '../hooks/use-subscription-dialogs';

type SubscriptionActionsMenuProps = Readonly<{
  subscription: SubscriptionTarget
  isBusy: boolean
  onChangePlan: (subscription: SubscriptionTarget) => void
  onCancel: (subscription: SubscriptionTarget) => void
}>;

/** The row menu of one subscription; a canceled subscription cannot be changed (AC6), so it has none. */
export function SubscriptionActionsMenu(props: SubscriptionActionsMenuProps): React.JSX.Element | null {
  const { subscription, isBusy, onChangePlan, onCancel } = props;
  if (subscription.status === 'canceled') {
    return null;
  }
  return (
    <RowActionsMenu
      subject={subscription.orgName}
      disabled={isBusy}
      actions={[
        { label: 'Change plan', onSelect: () => onChangePlan(subscription) },
        { label: 'Cancel subscription', onSelect: () => onCancel(subscription) },
      ]}
    />
  );
}
