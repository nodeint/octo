import { Badge } from '@workspace/ds/badge';
import { Collapsible } from '@workspace/ds/collapsible';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Text } from '@workspace/ds/text';
import { TextButton } from '@workspace/ds/text-button';
import * as React from 'react';

import type { Phone } from '../../../../users/model/user';
import { RowMenu } from '../shared/row-menu';
import { SectionRow, SectionValue } from '../shared/section-row';
import { AddPhoneForm } from './add-phone-form';
import type { ProfileEdit } from './profile-editor';
import { PROFILE_ACTION_PATH, useProfileSubmit } from './use-profile-submit';
import { VerifyPhoneForm } from './verify-phone-form';

type PhoneRowProps = Readonly<{
  phones: readonly Phone[]
  isMobile: boolean
  onEdit: (edit: ProfileEdit) => void
}>;

export function PhoneRow({ phones, isMobile, onEdit }: PhoneRowProps): React.JSX.Element {
  const fetcher = useProfileSubmit();
  const [isAdding, setIsAdding] = React.useState(false);
  const [verifying, setVerifying] = React.useState<string | null>(null);

  function setPrimary(phone: string): void {
    void fetcher.submit({ intent: 'set-primary-phone', phone }, { method: 'post', action: PROFILE_ACTION_PATH });
  }

  return (
    <SectionRow label="Phone numbers" isMobile={isMobile}>
      {phones.map(({ number, isVerified }, index) => (
        <Collapsible.Root
          key={number}
          open={verifying === number}
          onOpenChange={(isOpen) => setVerifying(isOpen ? number : null)}
        >
          <SectionValue
            action={(
              <RowMenu label={`Actions for ${number}`}>
                {isVerified && index > 0 && (
                  <DropdownMenu.Item disabled={fetcher.state !== 'idle'} onClick={() => setPrimary(number)}>
                    Set as primary
                  </DropdownMenu.Item>
                )}
                <DropdownMenu.Item variant="destructive" onClick={() => onEdit({ kind: 'remove-phone', phone: number })}>
                  Remove phone number
                </DropdownMenu.Item>
              </RowMenu>
            )}
          >
            {isVerified
              ? <Text variant="body" numeric>{number}</Text>
              : (
                <Collapsible.Trigger render={<TextButton variant="ghost" />}>
                  <Text variant="body" numeric>{number}</Text>
                </Collapsible.Trigger>
              )}
            {index === 0 && <Badge variant="primary">Primary</Badge>}
            {!isVerified && <Badge variant="outline">Unverified</Badge>}
          </SectionValue>
          {!isVerified && (
            <Collapsible.Panel>
              <VerifyPhoneForm phone={number} onClose={() => setVerifying(null)} />
            </Collapsible.Panel>
          )}
        </Collapsible.Root>
      ))}
      <Collapsible.Root open={isAdding} onOpenChange={setIsAdding}>
        <SectionValue>
          <Collapsible.Trigger render={<TextButton variant="subtle"/>}>
            + Add phone number
          </Collapsible.Trigger>
        </SectionValue>
        <Collapsible.Panel>
          <AddPhoneForm onClose={() => setIsAdding(false)} />
        </Collapsible.Panel>
      </Collapsible.Root>
    </SectionRow>
  );
}
