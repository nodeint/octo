/** A UTC calendar day as `YYYY-MM-DD`. Such texts sort in time order. */
export type UtcDay = string;

const MS_PER_DAY = 86_400_000;
const DAY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/u;
const MONTH_OFFSET = 1;

function toMs(day: UtcDay): number {
  const match = DAY_PATTERN.exec(day);
  if (match === null) {
    throw new Error(`"${day}" is not a UTC day (YYYY-MM-DD).`);
  }
  return Date.UTC(Number(match[1]), Number(match[2]) - MONTH_OFFSET, Number(match[3]));
}

/** The UTC day that contains the instant `ms`. */
export function toUtcDay(ms: number): UtcDay {
  return new Date(ms).toISOString().slice(0, 'YYYY-MM-DD'.length);
}

/** Whether `text` names a day that exists, such as 2024-02-29 but not 2023-02-29. */
export function isRealUtcDay(text: string): text is UtcDay {
  const match = DAY_PATTERN.exec(text);
  return match !== null && toUtcDay(toMs(text)) === text;
}

/** The day `delta` days after `day`; a negative `delta` goes back. */
export function shiftUtcDay(day: UtcDay, delta: number): UtcDay {
  return toUtcDay(toMs(day) + delta * MS_PER_DAY);
}

/** How many days `later` is after `earlier`; negative when it is before. */
export function daysBetween(earlier: UtcDay, later: UtcDay): number {
  return Math.round((toMs(later) - toMs(earlier)) / MS_PER_DAY);
}
