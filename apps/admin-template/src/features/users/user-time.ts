const MS_PER_MINUTE = 60_000;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;

const relativeFormat = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const absoluteFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' });
const dayFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium' });

/** "3 hours ago", "yesterday"; `now` is a parameter so the result does not depend on the clock. */
export function formatRelative(iso: string, now: number): string {
  const minutes = Math.round((Date.parse(iso) - now) / MS_PER_MINUTE);
  if (Math.abs(minutes) < MINUTES_PER_HOUR) {
    return relativeFormat.format(minutes, 'minute');
  }
  const hours = Math.round(minutes / MINUTES_PER_HOUR);
  if (Math.abs(hours) < HOURS_PER_DAY) {
    return relativeFormat.format(hours, 'hour');
  }
  return relativeFormat.format(Math.round(hours / HOURS_PER_DAY), 'day');
}

export function formatDateTime(iso: string): string {
  return absoluteFormat.format(new Date(iso));
}

export function formatDay(iso: string): string {
  return dayFormat.format(new Date(iso));
}
