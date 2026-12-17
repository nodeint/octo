import { type StreamedState, useStreamedData } from '../../../lib/streamed-data';
import type { PlanList } from '../model/plan-query';

export type PlansData = PlanList & Readonly<{
  /** Subscribers per plan id; a plan without any is absent. */
  subscriberCounts: ReadonlyMap<string, number>
}>;

export type PlansDataState = StreamedState<PlansData>;

/** Follows the promise the loader streams; see {@link useStreamedData}. */
export function usePlansData(promise: Promise<PlansData>): PlansDataState {
  return useStreamedData(promise);
}
