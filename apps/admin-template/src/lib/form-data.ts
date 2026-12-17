export type FormFields = Readonly<Record<string, string | readonly string[]>>;

/** A form body for a fetcher; a list value adds one entry per item under the same key. */
export function toFormData(fields: FormFields): FormData {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    for (const item of typeof value === 'string' ? [value] : value) {
      body.append(key, item);
    }
  }
  return body;
}
