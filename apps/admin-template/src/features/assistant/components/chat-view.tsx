import { AppShell } from '@workspace/ds/app-shell';
import { Banner } from '@workspace/ds/banner';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Empty } from '@workspace/ds/empty';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';

import { type LiveTurn, type Notice, useAnswerStream } from '../hooks/use-answer-stream';
import { useConversationActions } from '../hooks/use-conversation-actions';
import { useFollowScroll } from '../hooks/use-follow-scroll';
import {
  type Conversation,
  type ConversationSummary,
  findLastTurn,
  isAnswering,
  type Turn,
} from '../model/conversation';
import type { Proposal } from '../model/proposal';
import { type ScriptId, suggestScripts } from '../model/scripts';
import { Composer } from './composer';
import { type ConversationDialog,ConversationDialogs } from './conversation-dialogs';
import { ConversationList } from './conversation-list';
import { ConversationNotFound } from './conversation-not-found';
import { Suggestions } from './suggestions';
import { Thread, type ThreadTurn, toThreadTurn } from './thread';

type ChatViewProps = Readonly<{
  conversations: readonly ConversationSummary[]
  now: number
  /** The id in the path, or `null` for a new chat. */
  currentId: string | null
  /** `null` when the id names no conversation; `undefined` for a new chat. */
  conversation: Conversation | null | undefined
  isDemoError: boolean
}>;

function EmptyChat(): React.JSX.Element {
  return (
    <Empty.Root bordered={false} width="full" py="lg">
      <Empty.Media size="md"><Icon name="sparkles" /></Empty.Media>
      <Empty.Header>
        <Empty.Title>Ask the assistant</Empty.Title>
        <Empty.Description>It looks things up in this admin and answers with what it finds.</Empty.Description>
      </Empty.Header>
    </Empty.Root>
  );
}

type Saved = Readonly<{
  turns: readonly Turn[]
  proposals: readonly Proposal[]
  last: Turn | undefined
  isAnswering: boolean
}>;

function readSaved(conversation: Conversation | null | undefined): Saved {
  if (conversation === undefined || conversation === null) {
    return { turns: [], proposals: [], last: undefined, isAnswering: false };
  }
  return {
    turns: conversation.turns,
    proposals: conversation.proposals,
    last: findLastTurn(conversation),
    isAnswering: isAnswering(conversation),
  };
}

function canRetryTurn(turn: Turn | undefined): turn is Turn {
  return turn !== undefined && (turn.answer.status === 'failed' || turn.answer.status === 'cancelled');
}

/** The saved turns up to the live one, then the live one. Only the last saved turn is retried, when none is live. */
function toThreadTurns(saved: Saved, live: LiveTurn | null, retry: (() => void) | null): ThreadTurn[] {
  const shown = live === null ? saved.turns : saved.turns.slice(0, live.baseTurns);
  const turns = shown.map((turn, index) => (
    toThreadTurn(turn, retry !== null && canRetryTurn(turn) && index === shown.length - 1 ? retry : null)
  ));
  if (live !== null) {
    turns.push({ key: 'live', message: live.message, answer: live.answer, onRetry: null });
  }
  return turns;
}

type AlertProps = Readonly<{ notice: Notice, canRetry: boolean, onRetry: () => void }>;

/** What happened to the last send, with Retry to send the same message again as a new turn. */
function Alert({ notice, canRetry, onRetry }: AlertProps): React.JSX.Element {
  return (
    <Banner.Root variant="warning">
      <Banner.Icon><Icon name="triangle-alert" /></Banner.Icon>
      <Banner.Content><Banner.Title>{notice.text}</Banner.Title></Banner.Content>
      <Banner.Action>
        <Button variant="outline" disabled={!canRetry} onClick={onRetry}><Icon name="refresh-cw" /> Retry</Button>
      </Banner.Action>
    </Banner.Root>
  );
}

/**
 * A frame of its own in the main area, which the route asks to fill: the conversation sidebar beside the thread, a
 * drawer below `lg` that the trigger opens. Only the thread scrolls; the sidebar and the composer stay in place.
 * The thread's area is a region, not a second `main`.
 */
type ChatLayoutProps = Readonly<{
  list: React.ReactNode
  /** The field under the thread; `null` where there is no conversation to write in. */
  composer: React.ReactNode
  children: React.ReactNode
}>;

function ChatLayout({ list, composer, children }: ChatLayoutProps): React.JSX.Element {
  return (
    <Sidebar.Provider mobileBelow="lg" collapsedMode="hidden" defaultWidth={280}>
      <AppShell.Root fit="parent">
        <AppShell.Body>
          {list}
          <Flex direction="column" flex="1" minWidth="0">
            <Box hideFrom="lg" px="lg" pt="lg">
              <Sidebar.Trigger variant="outline" size="sm"><Icon name="list" /></Sidebar.Trigger>
            </Box>
            <AppShell.Main
              padding="lg"
              maxWidth="4xl"
              aria-label="Conversation"
              render={<div role="region" />}
            >
              {children}
            </AppShell.Main>
            {composer === null ? null : (
              <Flex direction="column" width="full" maxWidth="4xl" alignSelf="center" px="lg" pb="lg">
                {composer}
              </Flex>
            )}
          </Flex>
        </AppShell.Body>
      </AppShell.Root>
    </Sidebar.Provider>
  );
}

/** The conversation list, the thread with its steps, the suggestions and the composer. */
export function ChatView(props: ChatViewProps): React.JSX.Element {
  const { conversations, now, currentId, conversation, isDemoError } = props;
  const saved = readSaved(conversation);
  const { live, notice, canSend, send, stop } = useAnswerStream({
    conversationId: currentId,
    savedTurns: saved.turns.length,
    isSavedAnswering: saved.isAnswering,
    isDemoError,
  });
  const follow = useFollowScroll(live?.answer.items, saved.turns.length > 0 || live !== null);
  const fieldRef = React.useRef<HTMLTextAreaElement>(null);
  const [dialog, setDialog] = React.useState<ConversationDialog | null>(null);
  const conversationActions = useConversationActions(currentId);
  const isSubmitted = (message: string, scriptId: ScriptId | null): boolean => {
    follow.follow();
    // The suggestion or Retry button that sent this goes away, so focus moves to the field instead of the page.
    fieldRef.current?.focus();
    return send(message, scriptId);
  };
  const shownNotice = notice?.conversationId === currentId ? notice : null;
  const retry = (): void => {
    if (shownNotice !== null) {
      isSubmitted(shownNotice.message, shownNotice.scriptId);
    } else if (canRetryTurn(saved.last)) {
      isSubmitted(saved.last.message, saved.last.scriptId);
    }
  };
  // With a notice, Retry is on the notice: the last turn is the one it is about, or was saved by the server.
  const turns = toThreadTurns(saved, live, shownNotice === null && canSend ? retry : null);
  const list = (
    <ConversationList
      conversations={conversations}
      currentId={currentId}
      now={now}
      onRename={(target) => setDialog({ kind: 'rename', conversation: target })}
      onDelete={(target) => setDialog({ kind: 'delete', conversation: target })}
    />
  );
  const dialogs = (
    <ConversationDialogs
      dialog={dialog}
      actions={conversationActions}
      onClose={() => setDialog(null)}
      getFocusAfterDelete={() => fieldRef.current}
    />
  );

  if (conversation === null) {
    return <ChatLayout list={list} composer={null}><ConversationNotFound />{dialogs}</ChatLayout>;
  }
  return (
    <ChatLayout
      list={list}
      composer={(
        <Composer
          fieldRef={fieldRef}
          isAnswering={live !== null && !live.isSettling}
          canSend={canSend}
          onSend={(message) => isSubmitted(message, null)}
          onStop={stop}
        />
      )}
    >
      <Stack gap="xl" flex="1">
        {turns.length === 0
          ? <EmptyChat />
          : <Thread turns={turns} proposals={saved.proposals} conversationId={currentId} />}
        {shownNotice === null ? null : <Alert notice={shownNotice} canRetry={canSend} onRetry={retry} />}
        {live !== null || saved.isAnswering ? null : (
          <Suggestions
            scripts={suggestScripts(saved.last?.scriptId ?? null)}
            onPick={(script) => isSubmitted(script.label, script.id)}
          />
        )}
        <Box ref={follow.endRef} aria-hidden />
      </Stack>
      {dialogs}
    </ChatLayout>
  );
}
