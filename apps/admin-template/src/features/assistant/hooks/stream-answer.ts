import type { Answer } from '../model/conversation';
import { closeItems, foldItemEvent } from '../model/fold-events';
import { ANSWER_ENDPOINT } from '../model/paths';
import { type ErrorBody, isFinalEvent, MODEL_ID, type OutputItem, type StreamEvent } from '../model/responses';
import type { ScriptId } from '../model/scripts';
import { parseEvents } from '../model/sse';

export const DROPPED = 'The connection dropped before the answer finished.';
const REFUSED = 'The assistant did not accept this message.';

export type AnswerInput = Readonly<{
  message: string
  conversationId: string | null
  scriptId: ScriptId | null
  isDemoError: boolean
}>;

export type StreamHandlers = Readonly<{
  /** The server opened the answer in this conversation. */
  onOpened: (conversationId: string) => void
  /** The items so far, after each event. */
  onItems: (items: readonly OutputItem[]) => void
}>;

export type StreamOutcome = Readonly<{
  answer: Answer
  /** The stream broke off without its final event, and the admin did not stop it. */
  isDropped: boolean
  /** The server refused the message before an answer began, with this reason; nothing was saved. */
  refusal: string | null
}>;

function isErrorBody(value: unknown): value is ErrorBody {
  return typeof value === 'object' && value !== null && 'error' in value
    && typeof value.error === 'object' && value.error !== null
    && 'message' in value.error && typeof value.error.message === 'string';
}

async function readRefusal(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json();
    return isErrorBody(body) ? body.error.message : REFUSED;
  } catch {
    return REFUSED;
  }
}

function toRequestBody(input: AnswerInput): string {
  const { message, conversationId, scriptId, isDemoError } = input;
  return JSON.stringify({
    model: MODEL_ID,
    input: message,
    stream: true,
    ...(conversationId === null ? {} : { conversation: conversationId }),
    metadata: {
      ...(scriptId === null ? {} : { script: scriptId }),
      ...(isDemoError ? { demo: 'error' } : {}),
    },
  });
}

/** Reads the events of the body one chunk after another, so each is handled before the next arrives. */
async function* readEvents(body: ReadableStream<Uint8Array>): AsyncGenerator<StreamEvent> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let rest = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) {
      return;
    }
    const parsed = parseEvents(rest + decoder.decode(value, { stream: true }));
    ({ rest } = parsed);
    yield* parsed.events;
  }
}

/** What has arrived of one answer. */
class Progress {
  public items: readonly OutputItem[] = [];
  public final: Answer | null = null;
  private readonly handlers: StreamHandlers;

  constructor(handlers: StreamHandlers) {
    this.handlers = handlers;
  }

  public apply(event: StreamEvent): void {
    if (event.type === 'response.created') {
      this.handlers.onOpened(event.response.conversation.id);
    } else if (isFinalEvent(event)) {
      this.final = event.type === 'response.completed'
        ? { status: 'completed', items: event.response.output }
        : { status: 'failed', items: event.response.output, reason: event.response.error?.message ?? REFUSED };
    } else {
      this.items = foldItemEvent(this.items, event);
      this.handlers.onItems(this.items);
    }
  }
}

async function receive(input: AnswerInput, progress: Progress, signal: AbortSignal): Promise<StreamOutcome> {
  const response = await fetch(ANSWER_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: toRequestBody(input),
    signal,
  });
  if (!response.ok || response.body === null) {
    const refusal = await readRefusal(response);
    return { answer: { status: 'failed', items: [], reason: refusal }, isDropped: false, refusal };
  }
  for await (const event of readEvents(response.body)) {
    progress.apply(event);
  }
  if (progress.final === null) {
    return { answer: { status: 'failed', items: closeItems(progress.items), reason: DROPPED }, isDropped: true, refusal: null };
  }
  return { answer: progress.final, isDropped: false, refusal: null };
}

/**
 * Posts the message and reads the answer as it streams. It never throws: a stop becomes a `cancelled` answer, and a
 * broken connection or a stream without its final event becomes a `failed` one that is marked as dropped.
 */
export async function streamAnswer(
  input: AnswerInput,
  handlers: StreamHandlers,
  signal: AbortSignal,
): Promise<StreamOutcome> {
  const progress = new Progress(handlers);
  try {
    return await receive(input, progress, signal);
  } catch {
    if (signal.aborted) {
      return { answer: { status: 'cancelled', items: closeItems(progress.items) }, isDropped: false, refusal: null };
    }
    return {
      answer: { status: 'failed', items: closeItems(progress.items), reason: DROPPED },
      isDropped: true,
      refusal: null,
    };
  }
}
