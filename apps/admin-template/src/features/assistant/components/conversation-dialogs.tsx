import { AlertDialog } from '@workspace/ds/alert-dialog';
import { Banner } from '@workspace/ds/banner';
import { Button } from '@workspace/ds/button';
import { Dialog } from '@workspace/ds/dialog';
import { Field } from '@workspace/ds/field';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { Spinner } from '@workspace/ds/spinner';
import * as React from 'react';

import { FormDialogFrame } from '../../../components/form-dialog-frame';
import type { ConversationActions } from '../hooks/use-conversation-actions';
import { type ConversationSummary, explainTitle, MAX_TITLE_LENGTH, normalizeTitle } from '../model/conversation';

/** The conversation a dialog is about, and what it does to it. */
export type ConversationDialog = Readonly<{ kind: 'rename' | 'delete', conversation: ConversationSummary }>;

type BodyProps = Readonly<{
  conversation: ConversationSummary
  actions: ConversationActions
  onClose: () => void
}>;

function RenameBody({ conversation, actions, onClose }: BodyProps): React.JSX.Element {
  const [title, setTitle] = React.useState(conversation.title);
  const [error, setError] = React.useState<string | null>(null);
  const submit = async (): Promise<void> => {
    const normalized = normalizeTitle(title);
    const problem = explainTitle(normalized) ?? await actions.rename(conversation.id, normalized);
    if (problem === null) {
      onClose();
    } else {
      setError(problem);
    }
  };
  return (
    <>
      <Dialog.Header>
        <Dialog.HeaderContent>
          <Dialog.Title>Rename conversation</Dialog.Title>
          <Dialog.Description>The title is how this conversation appears in the list.</Dialog.Description>
        </Dialog.HeaderContent>
      </Dialog.Header>
      <Dialog.Body>
        <Field.Root invalid={error !== null}>
          <Field.Label htmlFor="conversation-title">Title</Field.Label>
          <Input
            id="conversation-title"
            value={title}
            maxLength={MAX_TITLE_LENGTH + 1}
            autoComplete="off"
            onValueChange={(value) => {
              setTitle(value);
              setError(null);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
                event.preventDefault();
                void submit();
              }
            }}
          />
          <Field.Error>{error ?? undefined}</Field.Error>
        </Field.Root>
      </Dialog.Body>
      <Dialog.Footer>
        <Dialog.Close>Cancel</Dialog.Close>
        <Button disabled={actions.isBusy} onClick={() => void submit()}>
          {actions.isBusy ? <Spinner /> : null} Save
        </Button>
      </Dialog.Footer>
    </>
  );
}

function DeleteBody({ conversation, actions, onClose }: BodyProps): React.JSX.Element {
  const [error, setError] = React.useState<string | null>(null);
  const confirm = async (event: React.MouseEvent): Promise<void> => {
    // The dialog stays open until the server has answered, so a refusal can be shown in it.
    event.preventDefault();
    const problem = await actions.remove(conversation.id);
    if (problem === null) {
      onClose();
    } else {
      setError(problem);
    }
  };
  return (
    <AlertDialog.Content width="sm">
      <AlertDialog.Header>
        <AlertDialog.HeaderMedia size="lg"><Icon name="trash-2" /></AlertDialog.HeaderMedia>
        <AlertDialog.HeaderContent>
          <AlertDialog.Title>{`Delete “${conversation.title}”?`}</AlertDialog.Title>
          <AlertDialog.Description>
            Its messages are removed for good. Activity entries about its changes stay, without the link to it.
          </AlertDialog.Description>
        </AlertDialog.HeaderContent>
      </AlertDialog.Header>
      {error === null
        ? null
        : (
            <Banner.Root variant="destructive">
              <Banner.Content><Banner.Title>{error}</Banner.Title></Banner.Content>
            </Banner.Root>
          )}
      <AlertDialog.Footer>
        <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
        <AlertDialog.Action variant="destructive" disabled={actions.isBusy} onClick={(event) => void confirm(event)}>
          {actions.isBusy ? <Spinner /> : null} Delete
        </AlertDialog.Action>
      </AlertDialog.Footer>
    </AlertDialog.Content>
  );
}

type ConversationDialogsProps = Readonly<{
  dialog: ConversationDialog | null
  actions: ConversationActions
  onClose: () => void
  /** Where focus goes once a conversation is deleted: its row, which held focus, is gone. */
  getFocusAfterDelete: () => HTMLElement | null
}>;

/** The rename form and the delete confirmation. Each starts over when it opens. */
export function ConversationDialogs(props: ConversationDialogsProps): React.JSX.Element {
  const { dialog, actions, onClose, getFocusAfterDelete } = props;
  const deletedRef = React.useRef(false);
  const onOpenChange = (isOpen: boolean): void => {
    if (!isOpen) {
      onClose();
    }
  };
  const findFinalFocus = (): HTMLElement | boolean => {
    const target = deletedRef.current ? getFocusAfterDelete() : null;
    deletedRef.current = false;
    return target ?? true;
  };
  const key = dialog === null ? 'closed' : `${dialog.kind}-${dialog.conversation.id}`;
  return (
    <>
      <FormDialogFrame isOpen={dialog?.kind === 'rename'} onOpenChange={onOpenChange}>
        {dialog?.kind === 'rename' ? <RenameBody key={key} conversation={dialog.conversation} actions={actions} onClose={onClose} /> : null}
      </FormDialogFrame>
      <AlertDialog.Root open={dialog?.kind === 'delete'} onOpenChange={onOpenChange}>
        <AlertDialog.Portal>
          <AlertDialog.Backdrop />
          <AlertDialog.Popup finalFocus={findFinalFocus}>
            {dialog?.kind === 'delete' ? <DeleteBody
                key={key}
                conversation={dialog.conversation}
                actions={actions}
                onClose={() => {
                  deletedRef.current = true;
                  onClose();
                }}
              /> : null}
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </>
  );
}
