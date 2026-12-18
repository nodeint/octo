import type { UtcDay } from '../../../lib/utc-day';
import { type DashboardRange,PRESET_LABELS } from './range';

const dayFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

const shortDayFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

/** "Dec 1", for a UTC day. */
export function formatUtcDayShort(day: UtcDay): string {
  return shortDayFormat.format(new Date(`${day}T00:00:00Z`));
}

/** "Dec 1, 2026", for a UTC day. */
export function formatUtcDay(day: UtcDay): string {
  return dayFormat.format(new Date(`${day}T00:00:00Z`));
}

/** What a card says its numbers cover: "Last 30 days", or the two dates of a custom span. */
export function describeRange(range: DashboardRange): string {
  return range.key === 'custom'
    ? `${formatUtcDay(range.from)} – ${formatUtcDay(range.to)}`
    : `Last ${PRESET_LABELS[range.key]}`;
}
