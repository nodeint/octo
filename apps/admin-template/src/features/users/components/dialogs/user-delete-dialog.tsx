import { AlertDialog } from '@workspace/ds/alert-dialog';
import { Icon } from '@workspace/ds/icon';

type UserDeleteDialogProps = {
  /** What is being deleted, as a phrase: a name or "3 users". */
  subject: string
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  onConfirm: () => void
};

/** Asks before users are deleted for good. */
export function UserDeleteDialog(props: UserDeleteDialogProps): React.JSX.Element {
  const { subject, isOpen, onOpenChange, onConfirm } = props;
  return (
    <AlertDialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Popup>
          <AlertDialog.Content width="sm">
            <AlertDialog.Header>
              <AlertDialog.HeaderMedia size="lg"><Icon name="trash-2" /></AlertDialog.HeaderMedia>
              <AlertDialog.HeaderContent>
                <AlertDialog.Title>{`Delete ${subject}?`}</AlertDialog.Title>
                <AlertDialog.Description>
                  This removes the account and its access for good. It cannot be undone.
                </AlertDialog.Description>
              </AlertDialog.HeaderContent>
            </AlertDialog.Header>
            <AlertDialog.Footer>
              <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
              <AlertDialog.Action variant="destructive" onClick={onConfirm}>Delete</AlertDialog.Action>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
