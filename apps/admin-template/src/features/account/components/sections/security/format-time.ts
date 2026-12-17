const FORMAT = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' });

/** A timestamp as a short date and time, such as `Dec 17, 2026, 4:51 PM`. */
export function formatTime(iso: string): string {
  return FORMAT.format(new Date(iso));
}
