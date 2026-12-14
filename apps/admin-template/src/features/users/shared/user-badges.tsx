import { Badge } from '@workspace/ds/badge';

import { ROLE_LABELS, STATUS_LABELS, type UserRole, type UserStatus } from '../model/user';
import { STATUS_TONES } from './user-status';

const ROLE_VARIANTS: Readonly<Record<UserRole, Badge.Variant>> = {
  admin: 'primary',
  editor: 'outline',
  viewer: 'outline',
};

export function StatusBadge({ status }: { status: UserStatus }): React.JSX.Element {
  return <Badge tone={STATUS_TONES[status]} emphasis="solid-subtle">{STATUS_LABELS[status]}</Badge>;
}

export function RoleBadge({ role }: { role: UserRole }): React.JSX.Element {
  return <Badge variant={ROLE_VARIANTS[role]}>{ROLE_LABELS[role]}</Badge>;
}
