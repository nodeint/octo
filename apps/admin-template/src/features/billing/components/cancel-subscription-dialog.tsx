import { AlertDialog } from '@workspace/ds/alert-dialog';
import { Icon } from '@workspace/ds/icon';

type CancelSubscriptionDialogProps = Readonly<{
  /** The organization whose subscription is canceled; absent while no cancellation is being confirmed. */
  organizationName?: string
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  onConfirm: () => void
}>;

/** Asks before a subscription is canceled; dismissing it changes nothing. */
export function CancelSubscriptionDialog(props: CancelSubscriptionDialogProps): React.JSX.Element {
  const { organizationName = 'this organization', isOpen, onOpenChange, onConfirm } = props;
  const warningIcon = <Icon name="triangle-alert" />;
  return (
    <AlertDialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Popup>
          <AlertDialog.Content width="sm">
            <AlertDialog.Header>
              <AlertDialog.HeaderMedia size="lg">{warningIcon}</AlertDialog.HeaderMedia>
              <AlertDialog.HeaderContent>
                <AlertDialog.Title>{`Cancel the subscription of ${organizationName}?`}</AlertDialog.Title>
                <AlertDialog.Description>
                  The organization loses access to its plan. A canceled subscription cannot be changed.
                </AlertDialog.Description>
              </AlertDialog.HeaderContent>
            </AlertDialog.Header>
            <AlertDialog.Footer>
              <AlertDialog.Cancel>Keep subscription</AlertDialog.Cancel>
              <AlertDialog.Action variant="destructive" onClick={onConfirm}>Cancel subscription</AlertDialog.Action>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
