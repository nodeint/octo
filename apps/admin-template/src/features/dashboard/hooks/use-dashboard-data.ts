import { type StreamedState, useStreamedData } from '../../../lib/streamed-data';
import type { DashboardData } from '../model/dashboard';

export type DashboardDataState = StreamedState<DashboardData>;

/** Follows the promise the loader streams; see {@link useStreamedData}. */
export function useDashboardData(promise: Promise<DashboardData>): DashboardDataState {
  return useStreamedData(promise);
}
