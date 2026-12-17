/** What an account action returns to the page; `Field` names the inputs of its forms. */
export type AccountActionResult<Field extends string = string> =
  | Readonly<{ ok: true, message: string }>
  | Readonly<{ ok: false, message: string, fieldErrors: Readonly<Partial<Record<Field, string>>> }>;

/** A change the user asked for that the rules reject; `field` names the input at fault, if one is. */
export class AccountRuleError<Field extends string = string> extends Error {
  public readonly field: Field | null;

  constructor(message: string, field: Field | null = null) {
    super(message);
    this.name = 'AccountRuleError';
    this.field = field;
  }
}

export function readText(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === 'string' ? value.trim() : '';
}
