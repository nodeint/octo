import { Badge } from '@workspace/ds/badge';

import { ROLE_LABELS, STATUS_LABELS, type UserRole, type UserStatus } from '../model/user';

const STATUS_VARIANTS: Readonly<Record<UserStatus, Badge.Variant>> = {
  active: 'success',
  invited: 'info',
  disabled: 'secondary',
};

const ROLE_VARIANTS: Readonly<Record<UserRole, Badge.Variant>> = {
  admin: 'primary',
  editor: 'outline',
  viewer: 'outline',
};

export function StatusBadge({ status }: { status: UserStatus }): React.JSX.Element {
  return <Badge variant={STATUS_VARIANTS[status]}>{STATUS_LABELS[status]}</Badge>;
}

export function RoleBadge({ role }: { role: UserRole }): React.JSX.Element {
  return <Badge variant={ROLE_VARIANTS[role]}>{ROLE_LABELS[role]}</Badge>;
}
