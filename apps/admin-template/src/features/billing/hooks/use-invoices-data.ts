import type { ListPage } from '../../../lib/list-query';
import { type StreamedState, useStreamedData } from '../../../lib/streamed-data';
import type { InvoiceRow } from '../model/invoice-query';

export type InvoicesData = ListPage<InvoiceRow>;

export type InvoicesDataState = StreamedState<InvoicesData>;

/** Follows the promise the loader streams; see {@link useStreamedData}. */
export function useInvoicesData(promise: Promise<InvoicesData>): InvoicesDataState {
  return useStreamedData(promise);
}
