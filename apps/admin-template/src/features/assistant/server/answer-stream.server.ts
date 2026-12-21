import { AnswerRefusal, type AnswerRequest, parseAnswerRequest } from '../model/answer-request';
import type { Answer } from '../model/conversation';
import { closeItems, foldItemEvent } from '../model/fold-events';
import { MODEL_ID, type OutputItem, type ResponseEvent, type ResponseSnapshot } from '../model/responses';
import { encodeEvent } from '../model/sse';
import { saveAnswer, type StartedTurn, startTurn } from './assistant-store.server';
import { ScriptError } from './script-error';
import { respond } from './scripted-responder.server';

const STREAM_HEADERS = {
  'Content-Type': 'text/event-stream',
  // `no-transform` keeps a compressing server from holding the events back until it has a full block.
  'Cache-Control': 'no-cache, no-transform',
  Connection: 'keep-alive',
} as const;

const MS_PER_SECOND = 1000;
const GENERAL_FAILURE = 'The assistant could not finish this answer. Try again.';

function toJsonResponse(refusal: AnswerRefusal): Response {
  return Response.json(refusal.toBody(), { status: refusal.status });
}

async function readBody(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw AnswerRefusal.badRequest({ code: 'invalid_json', message: 'The request body is not valid JSON.' });
  }
}

type FailureReport = Readonly<{ code: string, message: string }>;

function toFailure(error: unknown): FailureReport {
  if (error instanceof ScriptError) {
    return { code: 'script_error', message: error.message };
  }
  console.error('The assistant failed to answer.', error);
  return { code: 'server_error', message: GENERAL_FAILURE };
}

type AnswerSession = Readonly<{
  /** The bytes of the event that opens the response. */
  open: () => Uint8Array
  /** The bytes of the next event, or `null` when the answer was interrupted meanwhile. */
  next: () => Promise<Readonly<{ bytes: Uint8Array | null, isLast: boolean }>>
  /** The bytes of the event for a failure, once its status is saved; `null` when the answer is already settled. */
  fail: (error: unknown) => Uint8Array | null
  interrupt: () => void
}>;

function createAnswerSession(
  started: StartedTurn,
  answerRequest: AnswerRequest,
  signal: AbortSignal,
): AnswerSession {
  const { conversationId } = started;
  const encoder = new TextEncoder();
  const abort = new AbortController();
  const events = respond(answerRequest, abort.signal);
  const createdAt = Math.floor(Date.now() / MS_PER_SECOND);
  let items: readonly OutputItem[] = [];
  let sequence = 0;
  let isSettled = false;

  const snapshot = (status: ResponseSnapshot['status'], error: ResponseSnapshot['error']): ResponseSnapshot => ({
    id: `resp_${started.turnId}`,
    object: 'response',
    created_at: createdAt,
    model: MODEL_ID,
    status,
    conversation: { id: conversationId },
    output: items,
    error,
  });
  const encode = (event: ResponseEvent): Uint8Array => {
    const bytes = encoder.encode(encodeEvent({ ...event, sequence_number: sequence }));
    sequence += 1;
    return bytes;
  };
  /** Saves the final status once, whoever ends the answer first. */
  const settle = (answer: Answer): void => {
    isSettled = true;
    saveAnswer(started, answer, Date.now());
  };
  /** The admin stopped, or the browser went away. What was sent so far stays. */
  const interrupt = (): void => {
    if (isSettled) {
      return;
    }
    settle({ status: 'cancelled', items: closeItems(items) });
    abort.abort(new DOMException('The answer was interrupted.', 'AbortError'));
    void events.return(undefined);
  };
  signal.addEventListener('abort', interrupt, { once: true });

  return {
    open: () => {
      saveAnswer(started, { status: 'in_progress', items }, Date.now());
      return encode({ type: 'response.created', response: snapshot('in_progress', null) });
    },
    next: async () => {
      const next = await events.next();
      if (isSettled) {
        return { bytes: null, isLast: true };
      }
      if (next.done === true) {
        settle({ status: 'completed', items });
        return { bytes: encode({ type: 'response.completed', response: snapshot('completed', null) }), isLast: true };
      }
      items = foldItemEvent(items, next.value);
      saveAnswer(started, { status: 'in_progress', items }, Date.now());
      return { bytes: encode(next.value), isLast: false };
    },
    fail: (error) => {
      if (isSettled) {
        return null;
      }
      const failure = toFailure(error);
      items = closeItems(items);
      settle({ status: 'failed', items, reason: failure.message });
      return encode({ type: 'response.failed', response: snapshot('failed', failure) });
    },
    interrupt,
  };
}

function runAnswerStream(
  request: Request,
  started: StartedTurn,
  answerRequest: AnswerRequest,
): ReadableStream<Uint8Array> {
  const session = createAnswerSession(started, answerRequest, request.signal);
  let isOpened = false;
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        if (!isOpened) {
          isOpened = true;
          controller.enqueue(session.open());
          return;
        }
        const { bytes, isLast } = await session.next();
        if (bytes !== null) {
          controller.enqueue(bytes);
        }
        if (isLast && bytes !== null) {
          controller.close();
        }
      } catch (error) {
        const bytes = session.fail(error);
        if (bytes !== null) {
          controller.enqueue(bytes);
          controller.close();
        }
      }
    },
    cancel: session.interrupt,
  });
}

/**
 * The endpoint of `POST /admin/assistant/v1/responses`: checks the request, starts the turn and streams the answer
 * as server-sent events while saving it. A refusal is JSON before any stream starts.
 */
export async function handleAnswerRequest(request: Request): Promise<Response> {
  try {
    const answerRequest = parseAnswerRequest(await readBody(request));
    const started = startTurn(answerRequest, Date.now());
    return new Response(runAnswerStream(request, started, answerRequest), { headers: STREAM_HEADERS });
  } catch (error) {
    if (error instanceof AnswerRefusal) {
      return toJsonResponse(error);
    }
    throw error;
  }
}
