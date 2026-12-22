import { Banner } from '@workspace/ds/banner';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { Trace } from '@workspace/ds/trace';

import type { Answer } from '../model/conversation';
import type { Proposal } from '../model/proposal';
import type { MessageItem, OutputItem } from '../model/responses';
import { ProposalCard } from './proposal-card';
import { ToolOutcome, ToolStep } from './tool-step';

function MessageView({ item }: { item: MessageItem }): React.JSX.Element | null {
  const text = item.content.map((part) => part.text).join('');
  if (text === '') {
    return null;
  }
  return (
    <Text variant="body" overflow="break" render={<p />}>{text}</Text>
  );
}

type ItemViewProps = Readonly<{
  item: OutputItem
  answer: Answer
  proposals: readonly Proposal[]
  conversationId: string | null
  /** The answer proposes changes, which show what its lookups found; their raw result stays on the step. */
  hasProposal: boolean
}>;

function ItemView({ item, answer, proposals, conversationId, hasProposal }: ItemViewProps): React.JSX.Element | null {
  if (item.type === 'message') {
    return <MessageView item={item} />;
  }
  if (item.type === 'function_call') {
    return (
      <ProposalCard
        item={item}
        proposal={proposals.find((proposal) => proposal.callId === item.call_id)}
        conversationId={conversationId}
        answerStatus={answer.status}
      />
    );
  }
  return (
    <>
      <Trace.Root><ToolStep item={item} /></Trace.Root>
      {hasProposal ? null : <ToolOutcome item={item} />}
    </>
  );
}

function Ending({ answer, onRetry }: { answer: Answer, onRetry: (() => void) | null }): React.JSX.Element | null {
  if (answer.status === 'in_progress' || answer.status === 'completed') {
    return null;
  }
  const retry = onRetry === null
    ? null
    : (
        <Banner.Action>
          <Button variant="outline" onClick={onRetry}><Icon name="refresh-cw" /> Retry</Button>
        </Banner.Action>
      );
  if (answer.status === 'failed') {
    return (
      <Banner.Root variant="destructive">
        <Banner.Icon><Icon name="triangle-alert" /></Banner.Icon>
        <Banner.Content>
          <Banner.Title>The answer failed</Banner.Title>
          <Banner.Description>{answer.reason}</Banner.Description>
        </Banner.Content>
        {retry}
      </Banner.Root>
    );
  }
  return (
    <Banner.Root>
      <Banner.Icon><Icon name="square" /></Banner.Icon>
      <Banner.Content>
        <Banner.Title>The answer was stopped</Banner.Title>
        <Banner.Description>What arrived is kept above.</Banner.Description>
      </Banner.Content>
      {retry}
    </Banner.Root>
  );
}

/** The steps, results and text of an answer, and how it ended. `onRetry` is set only on the last answer. */
type AnswerViewProps = Readonly<{
  answer: Answer
  onRetry: (() => void) | null
  /** The decisions saved in the conversation; none for the live answer. */
  proposals: readonly Proposal[]
  conversationId: string | null
}>;

export function AnswerView({ answer, onRetry, proposals, conversationId }: AnswerViewProps): React.JSX.Element {
  const hasProposal = answer.items.some((item) => item.type === 'function_call');
  return (
    <Stack gap="md" aria-live={answer.status === 'in_progress' ? 'polite' : undefined}>
      {answer.items.map((item) => (
        <ItemView
          key={item.id}
          item={item}
          answer={answer}
          proposals={proposals}
          conversationId={conversationId}
          hasProposal={hasProposal}
        />
      ))}
      {answer.status === 'in_progress' && answer.items.length === 0
        ? <Spinner aria-label="The assistant is starting to answer" />
        : null}
      <Ending answer={answer} onRetry={onRetry} />
    </Stack>
  );
}
