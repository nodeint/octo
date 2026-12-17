import { Popover } from '@workspace/ds/popover';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';

import type { User } from '../../../../users/model/user';
import { type ProfileEdit, ProfileEditor } from './profile-editor';

/** Pixels the popup sits inside the row's bottom edge. */
const ANCHOR_INSET = 10;

type ProfilePopoverProps = Readonly<{
  /** The open change of this row, or `null` while its popover is closed. */
  edit: ProfileEdit | null
  user: User
  onClose: () => void
  /** The row the popover opens over. */
  children: React.ReactNode
}>;

/** A row with the popover that edits it. The popover covers the row and takes its width. */
export function ProfilePopover({ edit, user, onClose, children }: ProfilePopoverProps): React.JSX.Element {
  const anchorRef = React.useRef<HTMLDivElement>(null);
  // A closing popover keeps its last form, so the content does not change while it animates out.
  const [shownEdit, setShownEdit] = React.useState(edit);
  if (edit !== null && edit !== shownEdit) {
    setShownEdit(edit);
  }

  return (
    <>
      <Stack ref={anchorRef} gap="0">{children}</Stack>
      <Popover.Root open={edit !== null} onOpenChange={(isOpen) => (isOpen ? undefined : onClose())}>
        <Popover.Portal>
          <Popover.Positioner anchor={anchorRef} align="end" sideOffset={({ anchor }) => -anchor.height + ANCHOR_INSET}>
            <Popover.Popup>
              <Popover.Content width="xl" size='lg'>
                {shownEdit === null ? null : <ProfileEditor edit={shownEdit} user={user} onClose={onClose} />}
              </Popover.Content>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </>
  );
}
