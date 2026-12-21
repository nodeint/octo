import { ASSISTANT_ACTIONS_PATH } from '../model/assistant-action';

export type ActionOutcome = Readonly<{ ok: boolean, message: string }>;

const FAILED = 'The change could not be sent. Try again.';

/** Posts one assistant action. It never throws: a refusal or a broken request is an outcome with its message. */
export async function postAction(fields: Readonly<Record<string, string | readonly string[]>>): Promise<ActionOutcome> {
  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    for (const text of typeof value === 'string' ? [value] : value) {
      form.append(key, text);
    }
  }
  try {
    const response = await fetch(ASSISTANT_ACTIONS_PATH, { method: 'POST', body: form });
    const body: unknown = await response.json();
    if (typeof body === 'object' && body !== null && 'ok' in body && 'message' in body
      && typeof body.ok === 'boolean' && typeof body.message === 'string') {
      return { ok: body.ok, message: body.message };
    }
    return { ok: false, message: FAILED };
  } catch {
    return { ok: false, message: FAILED };
  }
}
