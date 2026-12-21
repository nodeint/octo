import * as React from 'react';
import { useLocation, useNavigate, useNavigation, useRevalidator } from 'react-router';

import type { Answer } from '../model/conversation';
import { CONVERSATION_PATH } from '../model/paths';
import type { ScriptId } from '../model/scripts';
import { DROPPED, streamAnswer } from './stream-answer';

const SETTLE_INTERVAL_MS = 300;
const SETTLE_ATTEMPTS = 20;

/** The answer being received, with the message it answers. It is drawn until the saved copy has caught up. */
export type LiveTurn = Readonly<{
  message: string
  scriptId: ScriptId | null
  /** How many saved turns come before it. */
  baseTurns: number
  answer: Answer
  /** The stream has ended: the saved copy is awaited. */
  isSettling: boolean
}>;

/** Something the admin should know about the last send, with what it takes to send the same message again. */
export type Notice = Readonly<{
  text: string
  message: string
  scriptId: ScriptId | null
  /** The conversation it is shown in, or `null` for a new chat. */
  conversationId: string | null
}>;

export type AnswerStream = Readonly<{
  live: LiveTurn | null
  /** Set when the connection dropped or the message was refused, until the next message. */
  notice: Notice | null
  /** A message can be sent: no answer is streaming, settling or still running on the server. */
  canSend: boolean
  /** Returns `false` when the message was not taken, so the caller keeps the draft. */
  send: (message: string, scriptId: ScriptId | null) => boolean
  stop: () => void
}>;

type StreamOptions = Readonly<{
  /** The conversation on the page, or `null` for a new chat. */
  conversationId: string | null
  savedTurns: number
  isSavedAnswering: boolean
  isDemoError: boolean
}>;

type Page = StreamOptions & Readonly<{ search: string }>;

/**
 * One send, from the click to the moment its live copy is dropped. It belongs to the conversation of the page it was
 * sent from, and to the one the server opened.
 */
class Run {
  public readonly controller = new AbortController();
  public readonly pageId: string | null;
  public openedId: string | null = null;
  /** The page is on the conversation of the run; a new chat moves there once the server has opened it. */
  public hasArrived: boolean;

  constructor(pageId: string | null) {
    this.pageId = pageId;
    this.hasArrived = pageId !== null;
  }

  public get path(): string | null {
    return this.openedId === null ? null : `${CONVERSATION_PATH}/${this.openedId}`;
  }

  /** The page is on another conversation than the run's, and not just on its way to it. */
  public isLeftBy(currentId: string | null): boolean {
    if (this.openedId === null) {
      return currentId !== this.pageId;
    }
    if (currentId === this.openedId) {
      return false;
    }
    return this.hasArrived || currentId !== null;
  }
}

type Request = Readonly<{ page: Page, run: Run, message: string, scriptId: ScriptId | null }>;

type Actions = Readonly<{
  setLive: React.Dispatch<React.SetStateAction<LiveTurn | null>>
  setNotice: (notice: Notice) => void
  navigate: ReturnType<typeof useNavigate>
  revalidate: () => Promise<void>
  /** The run is still the one the hook follows; it stops being so when it is dropped or left. */
  isCurrent: (run: Run) => boolean
  release: () => void
}>;

function updateLive(setLive: Actions['setLive'], change: (turn: LiveTurn) => LiveTurn): void {
  setLive((current) => (current === null ? current : change(current)));
}

async function runAnswer(actions: Actions, request: Request): Promise<void> {
  const { setLive, setNotice, navigate, revalidate, isCurrent, release } = actions;
  const { page, run, message, scriptId } = request;
  const handlers = {
    onOpened: (conversationId: string): void => {
      run.openedId = conversationId;
      if (page.conversationId === null) {
        // A replace, so Back does not return to the empty chat; the route stays mounted, so the stream goes on.
        void navigate(
          { pathname: `${CONVERSATION_PATH}/${conversationId}`, search: page.search },
          { replace: true, preventScrollReset: true },
        );
      }
    },
    onItems: (items: Answer['items']): void => {
      if (isCurrent(run)) {
        updateLive(setLive, (turn) => ({ ...turn, answer: { status: 'in_progress', items } }));
      }
    },
  };
  const input = { message, scriptId, conversationId: page.conversationId, isDemoError: page.isDemoError };
  const { answer, isDropped, refusal } = await streamAnswer(input, handlers, run.controller.signal);
  if (!isCurrent(run)) {
    return;
  }
  const notice = { message, scriptId, conversationId: run.openedId ?? run.pageId };
  if (refusal !== null) {
    // Nothing was saved, so there is no saved copy to wait for.
    release();
    setNotice({ ...notice, text: refusal });
    return;
  }
  if (isDropped) {
    setNotice({ ...notice, text: DROPPED });
  }
  updateLive(setLive, (turn) => ({ ...turn, answer, isSettling: true }));
  await revalidate();
}

/** Keeps a notice only on the conversation it belongs to. */
function keepIn(conversationId: string | null): (notice: Notice | null) => Notice | null {
  return (notice) => (notice === null || notice.conversationId === conversationId ? notice : null);
}

function noop(): void {
  // Nothing to undo when polling gives up.
}

/** Asks for the saved conversation again until it has the finished answer; gives up after a few seconds. */
function pollSavedCopy(revalidate: () => Promise<void>, onGiveUp: () => void): () => void {
  let attempts = 0;
  const timer = window.setInterval(() => {
    attempts += 1;
    if (attempts > SETTLE_ATTEMPTS) {
      onGiveUp();
      return;
    }
    void revalidate();
  }, SETTLE_INTERVAL_MS);
  return () => window.clearInterval(timer);
}

/**
 * Asks for the saved data again, but not while the admin moves to another page: that would cancel the move, and the
 * stream would outlive the page it was left from.
 */
function useRevalidateWhenIdle(): () => Promise<void> {
  const { revalidate } = useRevalidator();
  const { state } = useNavigation();
  const stateRef = React.useRef(state);
  React.useEffect(() => {
    stateRef.current = state;
  });
  return React.useCallback(async (): Promise<void> => {
    if (stateRef.current === 'idle') {
      await revalidate();
    }
  }, [revalidate]);
}

type Ownership = Readonly<{
  runRef: React.RefObject<Run | null>
  /** Ends the run's hold on the hook and drops its live copy. */
  release: () => void
}>;

/**
 * The stream ends as soon as the admin starts to leave its conversation, so a slow page load cannot let it run on, and
 * the live copy and notice go with the conversation, so another conversation never shows them.
 */
function useLeaveGuard(currentId: string | null, ownership: Ownership, clearNotice: () => void): void {
  const { runRef, release } = ownership;
  const navigation = useNavigation();
  const { pathname } = useLocation();
  const target = navigation.location?.pathname;

  React.useLayoutEffect(() => {
    const run = runRef.current;
    if (run?.isLeftBy(currentId) === true) {
      run.controller.abort();
      release();
    } else if (run !== null && currentId === run.openedId) {
      run.hasArrived = true;
    }
    clearNotice();
  }, [currentId, runRef, release, clearNotice]);

  React.useEffect(() => {
    const run = runRef.current;
    if (run !== null && target !== undefined && target !== pathname && target !== run.path) {
      run.controller.abort();
    }
  }, [target, pathname, runRef]);

  React.useEffect(() => () => {
    runRef.current?.controller.abort();
  }, [runRef]);
}

/** Polls for the saved copy of an answer that has ended, and for one that runs with no stream on this page. */
function useSavedCopy(live: LiveTurn | null, options: StreamOptions, release: () => void): void {
  const { savedTurns, isSavedAnswering } = options;
  const revalidate = useRevalidateWhenIdle();

  // The live copy stays until the saved one has the finished answer, so the thread never shows a gap or a stale step.
  const isSettling = live?.isSettling === true;
  const isCaughtUp = live !== null && savedTurns > live.baseTurns && !isSavedAnswering;
  React.useEffect(() => {
    if (!isSettling) {
      return undefined;
    }
    if (isCaughtUp) {
      release();
      return undefined;
    }
    return pollSavedCopy(revalidate, release);
  }, [isSettling, isCaughtUp, revalidate, release]);

  // An answer that is saved as in progress with no stream here, such as after a reload, ends on the server when it
  // notices the dropped connection; the page asks again until it does.
  const isOrphaned = live === null && isSavedAnswering;
  React.useEffect(() => (isOrphaned ? pollSavedCopy(revalidate, noop) : undefined), [isOrphaned, revalidate]);
}

/**
 * Sends a message and draws the answer as it streams. The hook belongs to the chat route, which stays mounted when a
 * new chat moves to its saved path, so the stream goes on. Leaving the conversation ends it.
 */
export function useAnswerStream(options: StreamOptions): AnswerStream {
  const { conversationId, isSavedAnswering } = options;
  const [live, setLive] = React.useState<LiveTurn | null>(null);
  const [notice, setNotice] = React.useState<Notice | null>(null);
  const navigate = useNavigate();
  const { search } = useLocation();
  const revalidate = useRevalidateWhenIdle();
  const runRef = React.useRef<Run | null>(null);
  const page = React.useRef<Page>({ ...options, search });
  React.useEffect(() => {
    page.current = { ...options, search };
  });

  const release = React.useCallback((): void => {
    runRef.current = null;
    setLive(null);
  }, []);
  const isCurrent = React.useCallback((run: Run): boolean => runRef.current === run, []);
  const clearNotice = React.useCallback((): void => setNotice(keepIn(conversationId)), [conversationId]);

  const send = React.useCallback((message: string, scriptId: ScriptId | null): boolean => {
    if (runRef.current !== null || page.current.isSavedAnswering) {
      return false;
    }
    const run = new Run(page.current.conversationId);
    runRef.current = run;
    setNotice(null);
    setLive({
      message,
      scriptId,
      baseTurns: page.current.savedTurns,
      answer: { status: 'in_progress', items: [] },
      isSettling: false,
    });
    const actions = { setLive, setNotice, navigate, revalidate, isCurrent, release };
    void runAnswer(actions, { page: page.current, run, message, scriptId });
    return true;
  }, [navigate, revalidate, isCurrent, release]);

  const stop = React.useCallback((): void => {
    runRef.current?.controller.abort();
  }, []);

  useLeaveGuard(conversationId, { runRef, release }, clearNotice);
  useSavedCopy(live, options, release);

  return { live, notice, canSend: live === null && !isSavedAnswering, send, stop };
}
