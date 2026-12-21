import { Banner } from '@workspace/ds/banner';
import { Bubble } from '@workspace/ds/bubble';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { Trace } from '@workspace/ds/trace';

import type { Answer } from '../model/conversation';
import type { MessageItem, OutputItem } from '../model/responses';
import { ToolOutcome, ToolStep } from './tool-step';

function MessageView({ item }: { item: MessageItem }): React.JSX.Element | null {
  const text = item.content.map((part) => part.text).join('');
  if (text === '') {
    return null;
  }
  return (
    <Bubble.Root variant="secondary">
      <Bubble.Content>
        <Text variant="body" render={<p />}>{text}</Text>
      </Bubble.Content>
    </Bubble.Root>
  );
}

function ItemView({ item }: { item: OutputItem }): React.JSX.Element | null {
  if (item.type === 'message') {
    return <MessageView item={item} />;
  }
  return (
    <>
      <Trace.Root><ToolStep item={item} /></Trace.Root>
      <ToolOutcome item={item} />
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
export function AnswerView({ answer, onRetry }: { answer: Answer, onRetry: (() => void) | null }): React.JSX.Element {
  return (
    <Stack gap="md" aria-live={answer.status === 'in_progress' ? 'polite' : undefined}>
      {answer.items.map((item) => <ItemView key={item.id} item={item} />)}
      {answer.status === 'in_progress' && answer.items.length === 0
        ? <Spinner aria-label="The assistant is starting to answer" />
        : null}
      <Ending answer={answer} onRetry={onRetry} />
    </Stack>
  );
}
