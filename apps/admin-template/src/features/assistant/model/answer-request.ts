import { type ErrorBody, MODEL_ID } from './responses';
import { isScriptId, type ScriptId } from './scripts';

const BAD_REQUEST = 400;
const NOT_FOUND = 404;
const CONFLICT = 409;

type RefusalStatus = typeof BAD_REQUEST | typeof NOT_FOUND | typeof CONFLICT;

type RefusalDetail = Readonly<{ code: string, message: string, param?: string }>;

/** A request the endpoint refuses before it streams, with the status and the body OpenAI would send. */
export class AnswerRefusal extends Error {
  public readonly status: RefusalStatus;
  public readonly code: string;
  public readonly param: string | null;

  constructor(status: RefusalStatus, detail: RefusalDetail) {
    super(detail.message);
    this.name = 'AnswerRefusal';
    this.status = status;
    this.code = detail.code;
    this.param = detail.param ?? null;
  }

  public static badRequest(detail: RefusalDetail): AnswerRefusal {
    return new AnswerRefusal(BAD_REQUEST, detail);
  }

  public static notFound(detail: RefusalDetail): AnswerRefusal {
    return new AnswerRefusal(NOT_FOUND, detail);
  }

  public static conflict(detail: RefusalDetail): AnswerRefusal {
    return new AnswerRefusal(CONFLICT, detail);
  }

  public toBody(): ErrorBody {
    return { error: { message: this.message, type: 'invalid_request_error', code: this.code, param: this.param } };
  }
}

export type AnswerRequest = Readonly<{
  input: string
  /** `null` creates a conversation. */
  conversationId: string | null
  /** `null` is the general reply. */
  scriptId: ScriptId | null
  demo: 'error' | null
}>;

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

type Fields = Readonly<Record<string, unknown>>;

function readMetadata(body: Fields): Fields {
  const { metadata } = body;
  if (metadata === undefined) {
    return {};
  }
  if (!isRecord(metadata)) {
    throw AnswerRefusal.badRequest({ code: 'invalid_metadata', message: '`metadata` must be an object.', param: 'metadata' });
  }
  return metadata;
}

function readInput(body: Fields): string {
  const { input } = body;
  if (typeof input !== 'string' || input.trim() === '') {
    throw AnswerRefusal.badRequest({ code: 'invalid_input', message: '`input` must be a message as text.', param: 'input' });
  }
  return input;
}

function readConversation(body: Fields): string | null {
  const { conversation } = body;
  if (conversation === undefined) {
    return null;
  }
  if (typeof conversation !== 'string') {
    throw AnswerRefusal.badRequest({
      code: 'invalid_conversation',
      message: '`conversation` must be a conversation id.',
      param: 'conversation',
    });
  }
  return conversation;
}

function readScript(metadata: Fields): ScriptId | null {
  const { script } = metadata;
  if (script === undefined) {
    return null;
  }
  if (typeof script !== 'string') {
    throw AnswerRefusal.badRequest({
      code: 'invalid_script',
      message: '`metadata.script` must be a script id.',
      param: 'metadata.script',
    });
  }
  if (!isScriptId(script)) {
    throw AnswerRefusal.notFound({
      code: 'script_not_found',
      message: `There is no script "${script}".`,
      param: 'metadata.script',
    });
  }
  return script;
}

function readDemo(metadata: Fields): 'error' | null {
  const { demo } = metadata;
  if (demo === undefined) {
    return null;
  }
  if (demo !== 'error') {
    throw AnswerRefusal.badRequest({
      code: 'invalid_demo',
      message: '`metadata.demo` can only be "error".',
      param: 'metadata.demo',
    });
  }
  return demo;
}

/** Checks a request body against the subset of the Responses API the endpoint takes. Other fields are ignored. */
export function parseAnswerRequest(body: unknown): AnswerRequest {
  if (!isRecord(body)) {
    throw AnswerRefusal.badRequest({ code: 'invalid_request', message: 'The request body must be a JSON object.' });
  }
  if (body.stream !== true) {
    throw AnswerRefusal.badRequest({
      code: 'stream_required',
      message: 'This endpoint only streams. Send `stream: true`.',
      param: 'stream',
    });
  }
  if (body.model !== MODEL_ID) {
    throw AnswerRefusal.badRequest({ code: 'invalid_model', message: `\`model\` must be "${MODEL_ID}".`, param: 'model' });
  }
  const input = readInput(body);
  const conversationId = readConversation(body);
  const metadata = readMetadata(body);
  return { input, conversationId, scriptId: readScript(metadata), demo: readDemo(metadata) };
}
