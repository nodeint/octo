import { Badge } from '@workspace/ds/badge';
import type { Dot } from '@workspace/ds/dot';

import { SUBSCRIPTION_STATUS_LABELS, type SubscriptionStatus } from '../model/subscription';

const TONES: Readonly<Record<SubscriptionStatus, Dot.Tone>> = {
  trialing: 'info',
  active: 'success',
  past_due: 'warning',
  canceled: 'base',
};

export function SubscriptionStatusBadge({ status }: { status: SubscriptionStatus }): React.JSX.Element {
  return <Badge tone={TONES[status]} emphasis="solid-subtle">{SUBSCRIPTION_STATUS_LABELS[status]}</Badge>;
}
