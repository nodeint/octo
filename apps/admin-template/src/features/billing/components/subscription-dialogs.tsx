import type { Plan } from '../../plans/model/plan';
import type { SubscriptionDialogs } from '../hooks/use-subscription-dialogs';
import { CancelSubscriptionDialog } from './cancel-subscription-dialog';
import { ChangePlanDialog } from './change-plan-dialog';

type SubscriptionDialogsViewProps = Readonly<{
  dialogs: SubscriptionDialogs
  /** The plans that can be chosen. */
  activePlans: readonly Plan[]
}>;

/** The change-plan dialog and the cancel confirmation that {@link SubscriptionDialogs} controls. */
export function SubscriptionDialogsView({ dialogs, activePlans }: SubscriptionDialogsViewProps): React.JSX.Element {
  const { mutations, changeForm, cancelForm } = dialogs;
  return (
    <>
      <ChangePlanDialog
        subscription={changeForm.target}
        plans={activePlans}
        isOpen={changeForm.isOpen}
        onOpenChange={(isOpen) => (isOpen ? undefined : changeForm.close())}
        errors={mutations.formErrors}
        isSubmitting={mutations.isSubmitting}
        onSubmit={dialogs.submitChange}
      />
      <CancelSubscriptionDialog
        organizationName={cancelForm.target?.orgName}
        isOpen={cancelForm.isOpen}
        onOpenChange={(isOpen) => (isOpen ? undefined : cancelForm.close())}
        onConfirm={dialogs.confirmCancel}
      />
    </>
  );
}
