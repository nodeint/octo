import type { ListPage } from '../../../lib/list-query';
import { type StreamedState, useStreamedData } from '../../../lib/streamed-data';
import type { Plan } from '../../plans/model/plan';
import type { OrganizationRow } from '../model/organization';
import type { OrganizationCounts } from '../model/organization-query';

export type OrganizationsData = Readonly<{
  page: ListPage<OrganizationRow>
  counts: OrganizationCounts
  /** The plans a new organization can start on. */
  activePlans: readonly Plan[]
}>;

export type OrganizationsDataState = StreamedState<OrganizationsData>;

/** Follows the promise the loader streams; see {@link useStreamedData}. */
export function useOrganizationsData(promise: Promise<OrganizationsData>): OrganizationsDataState {
  return useStreamedData(promise);
}
