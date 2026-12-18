import { type StreamedState, useStreamedData } from '../../../lib/streamed-data';

export type DashboardDataState<Data> = StreamedState<Data>;

/** Follows the promise a dashboard loader streams; see {@link useStreamedData}. */
export function useDashboardData<Data>(promise: Promise<Data>): DashboardDataState<Data> {
  return useStreamedData(promise);
}
