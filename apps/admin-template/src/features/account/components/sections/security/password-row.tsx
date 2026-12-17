import { Text } from '@workspace/ds/text';

import { SectionActionValue } from '../shared/section-action-value';
import { SectionRow } from '../shared/section-row';
import type { SecurityEdit } from './security-editor';

type PasswordRowProps = Readonly<{
  isMobile: boolean
  onEdit: (edit: SecurityEdit) => void
}>;

export function PasswordRow({ isMobile, onEdit }: PasswordRowProps): React.JSX.Element {
  return (
    <SectionRow label="Password" isMobile={isMobile}>
      <SectionActionValue
        isMobile={isMobile}
        actionLabel="Update password"
        onAction={() => onEdit({ kind: 'update-password' })}
      >
        <Text variant="body" aria-label="Password hidden">••••••••••</Text>
      </SectionActionValue>
    </SectionRow>
  );
}
