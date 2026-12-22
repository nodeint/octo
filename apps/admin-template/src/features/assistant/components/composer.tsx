import { Icon } from '@workspace/ds/icon';
import { InputGroup } from '@workspace/ds/input-group';
import { Textarea } from '@workspace/ds/textarea';
import * as React from 'react';

/** A block addon starts its items at the start edge; the button goes to the end, as in the InputGroup stories. */
const PUSH_END = { marginInlineStart: 'auto' } as const;

type ComposerProps = Readonly<{
  /** The field, so the page can move focus to it after an action whose button goes away. */
  fieldRef: React.RefObject<HTMLTextAreaElement | null>
  isAnswering: boolean
  /** A message can be sent now; otherwise Send waits and the draft stays. */
  canSend: boolean
  /** Returns `false` when the message was not taken. */
  onSend: (message: string) => boolean
  onStop: () => void
}>;

/** The field and its Send button, which becomes Stop while an answer streams. The page keeps it below the thread. */
export function Composer({ fieldRef, isAnswering, canSend, onSend, onStop }: ComposerProps): React.JSX.Element {
  const [text, setText] = React.useState('');
  const message = text.trim();

  const stop = (): void => {
    onStop();
    // The Stop button gives way to Send, so focus returns to the field instead of falling to the page.
    fieldRef.current?.focus();
  };

  const submit = (): void => {
    if (message === '' || isAnswering || !canSend) {
      return;
    }
    if (onSend(message)) {
      setText('');
    }
    fieldRef.current?.focus();
  };

  return (
    <InputGroup.Root>
      <Textarea
        ref={fieldRef}
        aria-label="Message"
        placeholder="Ask about billing, invoices or people"
        rows={1}
        value={text}
        onChange={(event) => setText(event.currentTarget.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
            event.preventDefault();
            submit();
          }
        }}
      />
      <InputGroup.Addon align="block-end">
        {isAnswering
          ? (
              <InputGroup.Button variant="outline" aria-label="Stop" style={PUSH_END} onClick={stop}>
                <Icon name="square" />
              </InputGroup.Button>
            )
          : (
              <InputGroup.Button variant="default" aria-label="Send" style={PUSH_END} disabled={message === '' || !canSend} onClick={submit}>
                <Icon name="arrow-up" />
              </InputGroup.Button>
            )}
      </InputGroup.Addon>
    </InputGroup.Root>
  );
}
