export type FieldErrors<Field extends string> = Readonly<Partial<Record<Field, string>>>;

export type ActionSuccess<Intent extends string> = Readonly<{ ok: true, intent: Intent, message: string }>;

export type ActionFailure<Intent extends string, Field extends string> = Readonly<{
  ok: false
  intent: Intent
  message: string
  fieldErrors: FieldErrors<Field>
}>;

/** What a route action returns to the page. `Field` names the inputs of its forms. */
export type ActionResult<Intent extends string, Field extends string> =
  | ActionSuccess<Intent>
  | ActionFailure<Intent, Field>;

const NO_FIELD_ERRORS: FieldErrors<never> = {};

/** The rules rejected a change; `fieldErrors` names the form fields at fault. */
export class RuleError<Field extends string = string> extends Error {
  public readonly fieldErrors: FieldErrors<Field>;

  constructor(message: string, fieldErrors: FieldErrors<Field> = NO_FIELD_ERRORS) {
    super(message);
    this.name = 'RuleError';
    this.fieldErrors = fieldErrors;
  }
}

/** The message of the {@link RuleError} a store throws when a record is not what the caller expected (AC10). */
export const CHANGED_SINCE_PROPOSED = 'Changed since this was proposed.';

/** A text field of the form; a missing field or a file reads as empty. */
export function readText(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === 'string' ? value : '';
}

type ActionHandler<Intent extends string, Result> = Readonly<{
  isIntent: (value: unknown) => value is Intent
  run: (intent: Intent) => Promise<Result>
  /** Names the action in the error for an unknown intent. */
  subject?: string
}>;

/** Runs the change a form asks for. A broken rule is a result the page shows; anything else is an error. */
export async function runAction<
  Intent extends string,
  Field extends string,
  Result extends ActionResult<Intent, Field>,
>(
  form: FormData,
  { isIntent, run, subject = 'action' }: ActionHandler<Intent, Result>,
): Promise<Result | ActionFailure<Intent, Field>> {
  const intent = form.get('intent');
  if (!isIntent(intent)) {
    throw new Error(`The request names an unknown ${subject}.`);
  }
  try {
    return await run(intent);
  } catch (error) {
    if (error instanceof RuleError) {
      return { ok: false, intent, message: error.message, fieldErrors: error.fieldErrors };
    }
    throw error;
  }
}
