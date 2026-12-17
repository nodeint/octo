import type { User } from '../../../../users/model/user';
import { RowPopover } from '../shared/row-popover';
import { type ProfileEdit, ProfileEditor } from './profile-editor';

type ProfilePopoverProps = Readonly<{
  /** The open change of this row, or `null` while its popover is closed. */
  edit: ProfileEdit | null
  user: User
  onClose: () => void
  /** The row the popover opens over. */
  children: React.ReactNode
}>;

/** A profile row with the popover that edits it. */
export function ProfilePopover({ edit, user, onClose, children }: ProfilePopoverProps): React.JSX.Element {
  return (
    <RowPopover
      edit={edit}
      onClose={onClose}
      renderEdit={(shown) => <ProfileEditor edit={shown} user={user} onClose={onClose} />}
    >
      {children}
    </RowPopover>
  );
}
