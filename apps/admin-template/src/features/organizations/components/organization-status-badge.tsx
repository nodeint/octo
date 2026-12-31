import { Badge } from '@workspace/ds/badge';

import { ORGANIZATION_STATUS_LABELS, type OrganizationStatus } from '../model/organization';

export function OrganizationStatusBadge({ status }: { status: OrganizationStatus }): React.JSX.Element {
  return (
    <Badge tone={status === 'active' ? 'success' : 'warning'} emphasis="control-soft">
      {ORGANIZATION_STATUS_LABELS[status]}
    </Badge>
  );
}
