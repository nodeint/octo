import type { UserDialogs } from '../../hooks/use-user-dialogs';
import type { UserMutations } from '../../hooks/use-user-mutations';
import type { User } from '../../model/user';
import type { UserCommand } from '../../shared/user-actions';
import { UserDeleteDialog } from './user-delete-dialog';
import { UserDrawer } from './user-drawer';
import { UserFormDialog,type UserFormValues } from './user-form-dialog';

type UsersDialogsProps = Readonly<{
  dialogs: UserDialogs
  mutations: UserMutations
  onCommand: (command: UserCommand, user: User) => void
  onSubmitForm: (values: UserFormValues) => void
}>;

/** The form, the details drawer and the delete confirmation, each open or closed by `dialogs`. */
export function UsersDialogs({ dialogs, mutations, onCommand, onSubmitForm }: UsersDialogsProps): React.JSX.Element {
  const { form, detail, removal } = dialogs;
  return (
    <>
      <UserFormDialog
        user={form.user}
        isOpen={form.isOpen}
        onOpenChange={(isOpen) => (isOpen ? undefined : dialogs.closeForm())}
        errors={mutations.formErrors}
        isSubmitting={mutations.isSubmitting}
        onSubmit={onSubmitForm}
      />
      <UserDrawer
        user={detail.user}
        isOpen={detail.isOpen}
        onOpenChange={(isOpen) => (isOpen ? undefined : dialogs.closeDetail())}
        onCommand={onCommand}
      />
      <UserDeleteDialog
        subject={removal.subject}
        isOpen={removal.isOpen}
        onOpenChange={(isOpen) => (isOpen ? undefined : dialogs.closeRemoval())}
        onConfirm={() => mutations.removeUsers(removal.ids)}
      />
    </>
  );
}
