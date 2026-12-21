import { Bubble } from '@workspace/ds/bubble';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import type { Answer, Turn } from '../model/conversation';
import type { Proposal } from '../model/proposal';
import { AnswerView } from './answer-view';

export type ThreadTurn = Readonly<{ key: string, message: string, answer: Answer, onRetry: (() => void) | null }>;

export function toThreadTurn(turn: Turn, onRetry: (() => void) | null): ThreadTurn {
  return { key: turn.id, message: turn.message, answer: turn.answer, onRetry };
}

/** The admin's messages with the answer to each, the oldest first. */
type ThreadProps = Readonly<{
  turns: readonly ThreadTurn[]
  proposals: readonly Proposal[]
  conversationId: string | null
}>;

export function Thread({ turns, proposals, conversationId }: ThreadProps): React.JSX.Element {
  return (
    <Stack gap="xl" render={<ol />} aria-label="Conversation">
      {turns.map((turn) => (
        <Stack key={turn.key} gap="md" render={<li />}>
          <Bubble.Root align="end">
            <Bubble.Content><Text variant="body" overflow="break" render={<p />}>{turn.message}</Text></Bubble.Content>
          </Bubble.Root>
          <AnswerView
            answer={turn.answer}
            onRetry={turn.onRetry}
            proposals={proposals}
            conversationId={conversationId}
          />
        </Stack>
      ))}
    </Stack>
  );
}
