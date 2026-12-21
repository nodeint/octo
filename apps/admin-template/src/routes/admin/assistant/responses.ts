import { handleAnswerRequest } from '../../../features/assistant/server/answer-stream.server';
import type { Route } from './+types/responses';

/** `POST /admin/assistant/v1/responses` streams an answer. It has no page, so the chat posts to it with `fetch`. */
export async function action({ request }: Route.ActionArgs): Promise<Response> {
  return handleAnswerRequest(request);
}
