import { PROPOSE_CHANGES } from './proposal';
import type { ToolResult } from './tool-result';

/**
 * A hand-written subset of the OpenAI Responses API, in the shape of its streaming events (D10, D12).
 * `octo:tool_call` is the only extension; its name carries the prefix the Open Responses specification asks for.
 */

export const MODEL_ID = 'octo-scripted';

export type ItemStatus = 'in_progress' | 'completed' | 'incomplete';

/** `annotations` and `logprobs` are always empty: the scripted responder has no citations or token probabilities. */
type OutputTextPart = Readonly<{ type: 'output_text', text: string, annotations: readonly never[], logprobs: readonly never[] }>;

export type MessageItem = Readonly<{
  type: 'message'
  id: string
  role: 'assistant'
  status: ItemStatus
  content: readonly OutputTextPart[]
}>;

export type ToolName =
  | 'get_attention_summary'
  | 'list_attention_organizations'
  | 'list_past_due_subscriptions'
  | 'get_mrr_by_plan'
  | 'list_open_invoices'
  | 'list_pending_invitations'
  | 'find_suspension_candidate'
  | 'find_cancellation_candidate'
  | 'find_past_due_organizations'
  | 'find_legacy_subscribers'
  | 'find_pending_invitations';

/** A lookup the server ran itself. */
export type ToolCallItem = Readonly<{
  type: 'octo:tool_call'
  id: string
  name: ToolName
  /** JSON text, as in a standard function call. */
  arguments: string
  status: ItemStatus
  /** `null` until the lookup is done. */
  result: ToolResult | null
}>;

/** A standard function call: the proposal that waits for the admin. Its arguments are the proposal as JSON. */
export type FunctionCallItem = Readonly<{
  type: 'function_call'
  id: string
  call_id: string
  name: typeof PROPOSE_CHANGES
  arguments: string
  status: ItemStatus
}>;

/** A standard input item: what happened to a function call, saved once the proposal is settled. */
export type FunctionCallOutputItem = Readonly<{
  type: 'function_call_output'
  id: string
  call_id: string
  output: string
}>;

export type OutputItem = MessageItem | ToolCallItem | FunctionCallItem;

type ResponseStatus = 'in_progress' | 'completed' | 'failed';

type ResponseError = Readonly<{ code: string, message: string }>;

export type ResponseSnapshot = Readonly<{
  id: string
  object: 'response'
  created_at: number
  model: typeof MODEL_ID
  status: ResponseStatus
  conversation: Readonly<{ id: string }>
  output: readonly OutputItem[]
  error: ResponseError | null
}>;

/** The events the responder produces; the endpoint adds the ones that open and close the response. */
export type ItemEvent =
  | Readonly<{ type: 'response.output_item.added', output_index: number, item: OutputItem }>
  | Readonly<{ type: 'response.output_item.done', output_index: number, item: OutputItem }>
  | Readonly<{
    type: 'response.content_part.added'
    item_id: string
    output_index: number
    content_index: number
    part: OutputTextPart
  }>
  | Readonly<{
    type: 'response.output_text.delta'
    item_id: string
    output_index: number
    content_index: number
    delta: string
    logprobs: readonly never[]
  }>
  | Readonly<{
    type: 'response.output_text.done'
    item_id: string
    output_index: number
    content_index: number
    text: string
    logprobs: readonly never[]
  }>
  | Readonly<{
    type: 'response.function_call_arguments.delta'
    item_id: string
    output_index: number
    delta: string
  }>
  | Readonly<{
    type: 'response.function_call_arguments.done'
    item_id: string
    output_index: number
    arguments: string
  }>
  | Readonly<{
    type: 'response.content_part.done'
    item_id: string
    output_index: number
    content_index: number
    part: OutputTextPart
  }>;

export type ResponseEvent =
  | ItemEvent
  | Readonly<{ type: 'response.created', response: ResponseSnapshot }>
  | Readonly<{ type: 'response.completed', response: ResponseSnapshot }>
  | Readonly<{ type: 'response.failed', response: ResponseSnapshot }>;

/** Every event on the wire carries its place in the stream. */
export type StreamEvent = ResponseEvent & Readonly<{ sequence_number: number }>;

/** The body of a refused request, in the shape of OpenAI's errors. */
export type ErrorBody = Readonly<{
  error: Readonly<{ message: string, type: 'invalid_request_error', code: string, param: string | null }>
}>;

export function isFinalEvent(event: ResponseEvent): event is Extract<ResponseEvent, { type: 'response.completed' | 'response.failed' }> {
  return event.type === 'response.completed' || event.type === 'response.failed';
}
