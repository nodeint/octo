import { Badge } from '@workspace/ds/badge';
import type { Dot } from '@workspace/ds/dot';

import { INVOICE_STATUS_LABELS, type InvoiceStatus } from '../model/invoice';

const TONES: Readonly<Record<InvoiceStatus, Dot.Tone>> = { paid: 'success', open: 'warning', void: 'base' };

export function InvoiceStatusBadge({ status }: { status: InvoiceStatus }): React.JSX.Element {
  return <Badge tone={TONES[status]} emphasis="solid-subtle">{INVOICE_STATUS_LABELS[status]}</Badge>;
}
