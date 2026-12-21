/** A failure of a script whose message is safe to show to the admin. Any other error shows a general message. */
export class ScriptError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ScriptError';
  }
}
