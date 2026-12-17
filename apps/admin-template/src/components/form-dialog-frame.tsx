import { Dialog } from '@workspace/ds/dialog';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';

type FormDialogFrameProps = Readonly<{
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  children: React.ReactNode
}>;

/** A modal with a close button in its corner; `children` are its header, body and footer. */
export function FormDialogFrame({ isOpen, onOpenChange, children }: FormDialogFrameProps): React.JSX.Element {
  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Content width="md">
            {children}
            <Float placement="top-end" inside offset="sm">
              <Dialog.CloseButton><Icon name="x" /></Dialog.CloseButton>
            </Float>
          </Dialog.Content>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
