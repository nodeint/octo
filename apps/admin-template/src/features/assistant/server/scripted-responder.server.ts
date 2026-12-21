import type { AnswerRequest } from '../model/answer-request';
import type { FunctionCallItem, ItemEvent, MessageItem, OutputItem, ToolCallItem } from '../model/responses';
import { ScriptError } from './script-error';
import { buildAnswer } from './scripted-answers.server';

const STEP_MIN_MS = 500;
const STEP_SPREAD_MS = 500;
const WORD_MS = 35;
const WORDS_PER_DELTA = 2;
const ARGUMENT_CHUNK = 48;
const ARGUMENT_MS = 25;

function toError(reason: unknown): Error {
  return reason instanceof Error ? reason : new Error('The wait was aborted.');
}

/** Waits, and stops waiting with the reason of the signal when it aborts. */
function sleep(milliseconds: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(toError(signal.reason));
      return;
    }
    const onAbort = (): void => {
      clearTimeout(timer);
      reject(toError(signal.reason));
    };
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    }, milliseconds);
    signal.addEventListener('abort', onAbort, { once: true });
  });
}

function splitIntoDeltas(text: string): readonly string[] {
  const words = text.match(/\S+\s*/gu) ?? [];
  const deltas: string[] = [];
  for (let start = 0; start < words.length; start += WORDS_PER_DELTA) {
    deltas.push(words.slice(start, start + WORDS_PER_DELTA).join(''));
  }
  return deltas;
}

async function* revealToolCall(
  item: ToolCallItem,
  index: number,
  signal: AbortSignal,
): AsyncGenerator<ItemEvent> {
  yield { type: 'response.output_item.added', output_index: index, item: { ...item, status: 'in_progress', result: null } };
  await sleep(STEP_MIN_MS + Math.random() * STEP_SPREAD_MS, signal);
  yield { type: 'response.output_item.done', output_index: index, item };
}

async function* revealMessage(
  item: MessageItem,
  index: number,
  signal: AbortSignal,
): AsyncGenerator<ItemEvent> {
  const text = item.content.map((part) => part.text).join('');
  const base = { item_id: item.id, output_index: index, content_index: 0 };
  yield { type: 'response.output_item.added', output_index: index, item: { ...item, status: 'in_progress', content: [] } };
  yield { ...base, type: 'response.content_part.added', part: { type: 'output_text', text: '', annotations: [], logprobs: [] } };
  for (const delta of splitIntoDeltas(text)) {
    await sleep(WORD_MS * WORDS_PER_DELTA, signal);
    yield { ...base, type: 'response.output_text.delta', delta, logprobs: [] };
  }
  yield { ...base, type: 'response.output_text.done', text, logprobs: [] };
  yield { ...base, type: 'response.content_part.done', part: { type: 'output_text', text, annotations: [], logprobs: [] } };
  yield { type: 'response.output_item.done', output_index: index, item };
}

async function* revealFunctionCall(
  item: FunctionCallItem,
  index: number,
  signal: AbortSignal,
): AsyncGenerator<ItemEvent> {
  const base = { item_id: item.id, output_index: index };
  yield { type: 'response.output_item.added', output_index: index, item: { ...item, status: 'in_progress', arguments: '' } };
  for (let start = 0; start < item.arguments.length; start += ARGUMENT_CHUNK) {
    await sleep(ARGUMENT_MS, signal);
    yield { ...base, type: 'response.function_call_arguments.delta', delta: item.arguments.slice(start, start + ARGUMENT_CHUNK) };
  }
  yield { ...base, type: 'response.function_call_arguments.done', arguments: item.arguments };
  yield { type: 'response.output_item.done', output_index: index, item };
}

function reveal(item: OutputItem, index: number, signal: AbortSignal): AsyncGenerator<ItemEvent> {
  switch (item.type) {
    case 'message':
      return revealMessage(item, index, signal);
    case 'function_call':
      return revealFunctionCall(item, index, signal);
    case 'octo:tool_call':
      return revealToolCall(item, index, signal);
    default: {
      const unreachable: never = item;
      throw new Error(`Unknown item ${JSON.stringify(unreachable)}.`);
    }
  }
}

/** How many events of the first item a demo failure lets through, so the failed answer shows something. */
const DEMO_FAILURE_AFTER_EVENTS = 4;

/**
 * The seam for a real provider: from a request and a signal to the events of the answer. A provider can replace
 * this function without a change to the endpoint, the store or the browser. It throws when the answer fails.
 */
export async function* respond(request: AnswerRequest, signal: AbortSignal): AsyncGenerator<ItemEvent> {
  const items = buildAnswer(request.scriptId);
  let sent = 0;
  for (const [index, item] of items.entries()) {
    for await (const event of reveal(item, index, signal)) {
      if (request.demo === 'error' && sent >= DEMO_FAILURE_AFTER_EVENTS) {
        throw new ScriptError('The demo asked this answer to fail.');
      }
      sent += 1;
      yield event;
    }
  }
}
