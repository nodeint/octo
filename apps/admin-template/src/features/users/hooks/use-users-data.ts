import { type StreamedState, useStreamedData } from '../../../lib/streamed-data';
import type { UserCounts, UserPage } from '../model/user-query';

export type UsersData = Readonly<{ page: UserPage, counts: UserCounts, now: number }>;

export type UsersDataState = StreamedState<UsersData>;

/** Follows the promise the loader streams; see {@link useStreamedData}. */
export function useUsersData(promise: Promise<UsersData>): UsersDataState {
  return useStreamedData(promise);
}
