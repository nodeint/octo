import { Badge } from '@workspace/ds/badge';
import { Collapsible } from '@workspace/ds/collapsible';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Text } from '@workspace/ds/text';
import { TextButton } from '@workspace/ds/text-button';
import * as React from 'react';

import { RowMenu } from '../shared/row-menu';
import { SectionRow, SectionValue } from '../shared/section-row';
import { AddTwoStepForm } from './add-two-step-form';
import type { SecurityEdit } from './security-editor';

type TwoStepRowProps = Readonly<{
  isEnabled: boolean
  isMobile: boolean
  onEdit: (edit: SecurityEdit) => void
}>;

export function TwoStepRow({ isEnabled, isMobile, onEdit }: TwoStepRowProps): React.JSX.Element {
  const [isAdding, setIsAdding] = React.useState(false);

  return (
    <SectionRow label="Two-step verification" isMobile={isMobile}>
      {isEnabled
        ? (
          <SectionValue
            action={(
              <RowMenu label="Actions for two-step verification">
                <DropdownMenu.Item variant="destructive" onClick={() => onEdit({ kind: 'remove-two-step' })}>
                  Remove two-step verification
                </DropdownMenu.Item>
              </RowMenu>
            )}
          >
            <Text variant="body">Authenticator app</Text>
            <Badge variant="primary">On</Badge>
          </SectionValue>
        )
        : (
          <Collapsible.Root open={isAdding} onOpenChange={setIsAdding}>
            <SectionValue>
              <Collapsible.Trigger render={<TextButton variant="subtle" />}>
                + Add two-step verification
              </Collapsible.Trigger>
            </SectionValue>
            <Collapsible.Panel>
              <AddTwoStepForm onClose={() => setIsAdding(false)} />
            </Collapsible.Panel>
          </Collapsible.Root>
        )}
    </SectionRow>
  );
}
