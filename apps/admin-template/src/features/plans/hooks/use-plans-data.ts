import { type StreamedState, useStreamedData } from '../../../lib/streamed-data';
import type { PlanList } from '../model/plan-query';

export type PlansData = PlanList;

export type PlansDataState = StreamedState<PlansData>;

/** Follows the promise the loader streams; see {@link useStreamedData}. */
export function usePlansData(promise: Promise<PlansData>): PlansDataState {
  return useStreamedData(promise);
}
