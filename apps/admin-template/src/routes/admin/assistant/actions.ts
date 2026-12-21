import { type AssistantActionResult, type AssistantIntent, isAssistantIntent } from '../../../features/assistant/model/assistant-action';
import { deleteConversation, renameConversation } from '../../../features/assistant/server/assistant-store.server';
import { decideProposal, runOperation } from '../../../features/assistant/server/proposal-runner.server';
import { readText, runAction } from '../../../lib/action';
import type { Route } from './+types/actions';

async function runIntent(intent: AssistantIntent, form: FormData): Promise<AssistantActionResult> {
  const conversationId = readText(form, 'conversationId');
  const callId = readText(form, 'callId');
  switch (intent) {
    case 'approve':
      decideProposal(conversationId, callId, {
        kind: 'approve',
        picked: new Set(form.getAll('operation').filter((id) => typeof id === 'string')),
        planId: readText(form, 'planId') || null,
      });
      return { ok: true, intent, message: 'The changes were approved.' };
    case 'reject':
      decideProposal(conversationId, callId, { kind: 'reject' });
      return { ok: true, intent, message: 'The changes were rejected.' };
    case 'run-operation':
      await runOperation(conversationId, callId, readText(form, 'operationId'));
      return { ok: true, intent, message: 'The change was run.' };
    case 'rename':
      renameConversation(conversationId, readText(form, 'title'));
      return { ok: true, intent, message: 'The conversation was renamed.' };
    case 'delete':
      deleteConversation(conversationId);
      return { ok: true, intent, message: 'The conversation was deleted.' };
    default: {
      const unreachable: never = intent;
      throw new Error(`Unhandled assistant intent: ${String(unreachable)}`);
    }
  }
}

/** Receives every assistant change that is not an answer. It has no page: the chat posts to it with `fetch`. */
export async function action({ request }: Route.ActionArgs): Promise<Response> {
  const form = await request.formData();
  const result = await runAction(form, {
    isIntent: isAssistantIntent,
    run: (intent) => runIntent(intent, form),
    subject: 'assistant action',
  });
  return Response.json(result);
}
