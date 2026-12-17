import type { ListPage } from '../../../lib/list-query';
import { type StreamedState, useStreamedData } from '../../../lib/streamed-data';
import type { Plan } from '../../plans/model/plan';
import type { InvoiceRow, SubscriptionRow } from '../model/billing-query';
import type { BillingStats } from '../model/subscription';

export type BillingData = Readonly<{
  stats: BillingStats
  /** The page of the open tab; the other is `null`. */
  subscriptions: ListPage<SubscriptionRow> | null
  invoices: ListPage<InvoiceRow> | null
  /** Every plan, archived ones included, because subscriptions keep an archived plan (D8). */
  plans: readonly Plan[]
  /** The plans a subscription can be moved to. */
  activePlans: readonly Plan[]
}>;

export type BillingDataState = StreamedState<BillingData>;

/** Follows the promise the loader streams; see {@link useStreamedData}. */
export function useBillingData(promise: Promise<BillingData>): BillingDataState {
  return useStreamedData(promise);
}
