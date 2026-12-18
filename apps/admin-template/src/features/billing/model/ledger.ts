import type { UtcDay } from '../../../lib/utc-day';
import type { Plan } from '../../plans/model/plan';
import { computeBillingStats, countSubscribers, type Subscription } from './subscription';

/** What the subscriptions add up to at one moment. `mrr` is in cents. */
export type SubscriptionTotals = Readonly<{
  mrr: number
  /** Subscriptions with status `active`. */
  active: number
  /** Subscriptions that are not canceled: trialing, active and past due. */
  subscribers: number
}>;

/** The totals at the end of one UTC day, and what started and ended during it. */
export type LedgerEntry = SubscriptionTotals & Readonly<{
  date: UtcDay
  /** Subscriptions started that day, trials included. */
  created: number
  /** Subscriptions canceled that day, from any status. */
  canceled: number
}>;

/** The daily record the subscription store keeps from the day it was seeded. */
export type SubscriptionLedger = Readonly<{
  /** The day the store was seeded. Days before it are not recorded. */
  firstDay: UtcDay
  /** The totals of the seed records, before any write. */
  seed: SubscriptionTotals
  /** One entry per day that had a write, oldest first. A day without one repeats the entry before it. */
  entries: readonly LedgerEntry[]
}>;

export type LedgerFlows = Readonly<{ created: number, canceled: number }>;

/** What one write adds to its day: the totals after it, and its flows. */
export type LedgerChange = SubscriptionTotals & LedgerFlows;

export function computeTotals(
  subscriptions: readonly Subscription[],
  findPlan: (planId: string) => Plan | undefined,
): SubscriptionTotals {
  const { mrr, active } = computeBillingStats(subscriptions, findPlan);
  return { mrr, active, subscribers: countSubscribers(subscriptions) };
}

/**
 * Writes the totals of `change` and adds its flows to the entry of `day`, which starts with zero flows when the day
 * has none. The stocks of an entry are always those of the last write of its day.
 */
export function recordEntry(
  entries: readonly LedgerEntry[],
  day: UtcDay,
  change: LedgerChange,
): LedgerEntry[] {
  const existing = entries.find((entry) => entry.date === day);
  const next: LedgerEntry = {
    mrr: change.mrr,
    active: change.active,
    subscribers: change.subscribers,
    date: day,
    created: (existing?.created ?? 0) + change.created,
    canceled: (existing?.canceled ?? 0) + change.canceled,
  };
  return existing === undefined
    ? [...entries, next]
    : entries.map((entry) => (entry === existing ? next : entry));
}
