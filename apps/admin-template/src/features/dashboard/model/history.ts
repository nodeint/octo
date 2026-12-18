import { daysBetween, shiftUtcDay, type UtcDay } from '../../../lib/utc-day';
import type { LedgerEntry, SubscriptionLedger } from '../../billing/model/ledger';

/** One day of the history; see `LedgerEntry`. */
export type HistoryPoint = LedgerEntry;

/** The longest span plus the span before it. */
const HISTORY_DAYS = 730;

const START_EVERY = 13;
const START_OFFSET = 5;
const CANCEL_EVERY = 23;
const CANCEL_OFFSET = 12;
/** Revenue per subscriber grows by this share over the sample, so the past is cheaper than now. */
const PRICE_DRIFT = 0.15;

type SampleFlows = Readonly<{ created: number, canceled: number }>;

/** The flows of the day that is `daysBefore` days before the first recorded day. */
function sampleFlows(daysBefore: number): SampleFlows {
  return {
    created: daysBefore % START_EVERY === START_OFFSET ? 1 : 0,
    canceled: daysBefore % CANCEL_EVERY === CANCEL_OFFSET ? 1 : 0,
  };
}

/**
 * The subscribers at the end of each sample day, by days before the first recorded day. Day 1 ends where the seed
 * begins, and each earlier day follows from the invariant
 * `subscribers(d) = subscribers(d - 1) + created(d) - canceled(d)`.
 */
function walkSubscribers(seedSubscribers: number, lastDaysBefore: number): readonly number[] {
  const subscribers: number[] = [0, seedSubscribers];
  for (let daysBefore = 1; daysBefore < lastDaysBefore; daysBefore += 1) {
    const { created, canceled } = sampleFlows(daysBefore);
    subscribers.push(subscribers[daysBefore] - created + canceled);
  }
  return subscribers;
}

function toSamplePoint(date: UtcDay, ledger: SubscriptionLedger, subscribers: readonly number[]): HistoryPoint {
  const { seed } = ledger;
  const daysBefore = daysBetween(date, ledger.firstDay);
  const share = subscribers[daysBefore] / seed.subscribers;
  return {
    date,
    subscribers: subscribers[daysBefore],
    active: Math.round(seed.active * share),
    mrr: Math.round(seed.mrr * share * (1 - (PRICE_DRIFT * (daysBefore - 1)) / HISTORY_DAYS)),
    ...sampleFlows(daysBefore),
  };
}

/**
 * The 730 days that end on `today`. Days from the day the store was seeded come from the ledger; a day without an entry
 * repeats the entry before it, with zero flows. Earlier days are sample data, a function of the first day and the seed
 * totals alone, so nothing done before the first read can change them. Entries after `today` are left out.
 */
export function buildHistory(ledger: SubscriptionLedger, today: UtcDay): readonly HistoryPoint[] {
  const firstDate = shiftUtcDay(today, 1 - HISTORY_DAYS);
  const lastDaysBefore = Math.max(0, daysBetween(firstDate, ledger.firstDay));
  const subscribers = walkSubscribers(ledger.seed.subscribers, lastDaysBefore);
  const entries = ledger.entries.filter((entry) => entry.date <= today);

  const points: HistoryPoint[] = [];
  let cursor = 0;
  let latest: LedgerEntry | undefined;
  for (let offset = 0; offset < HISTORY_DAYS; offset += 1) {
    const date = shiftUtcDay(firstDate, offset);
    if (date < ledger.firstDay) {
      points.push(toSamplePoint(date, ledger, subscribers));
      continue;
    }
    while (cursor < entries.length && entries[cursor].date <= date) {
      latest = entries[cursor];
      cursor += 1;
    }
    if (latest === undefined) {
      throw new Error(`The subscription ledger has no entry on or before ${date}.`);
    }
    points.push(latest.date === date ? latest : { ...latest, date, created: 0, canceled: 0 });
  }
  return points;
}

/** The points of the history from one day to another, both included. */
export type SpanReader = (from: UtcDay, to: UtcDay) => readonly HistoryPoint[];

/** Reads spans of `history`, which ends on `today`. */
export function createSpanReader(history: readonly HistoryPoint[], today: UtcDay): SpanReader {
  const indexOf = (day: UtcDay): number => HISTORY_DAYS - 1 - daysBetween(day, today);
  return (from, to) => history.slice(indexOf(from), indexOf(to) + 1);
}
