import { Button } from '@workspace/ds/button';
import { Flex } from '@workspace/ds/flex';
import { Header } from '@workspace/ds/header';

import type { Organization } from '../model/organization';
import { OrganizationStatusBadge } from './organization-status-badge';

type OrganizationDetailHeaderProps = Readonly<{
  organization: Organization
  isBusy: boolean
  onEdit: () => void
  onSetSuspended: (isSuspended: boolean) => void
}>;

/** The name and status of an organization, with the actions to edit, suspend or reactivate it. */
export function OrganizationDetailHeader(props: OrganizationDetailHeaderProps): React.JSX.Element {
  const { organization, isBusy, onEdit, onSetSuspended } = props;
  const isSuspended = organization.status === 'suspended';
  return (
    <Header.Root size="lg">
      <Header.Content>
        <Flex gap="sm" align="center">
          <Header.Title>{organization.name}</Header.Title>
          <OrganizationStatusBadge status={organization.status} />
        </Flex>
        <Header.Description>{organization.slug}</Header.Description>
      </Header.Content>
      <Header.Action>
        <Button variant="outline" disabled={isBusy} onClick={onEdit}>Edit</Button>
        <Button variant="outline" disabled={isBusy} onClick={() => onSetSuspended(!isSuspended)}>
          {isSuspended ? 'Reactivate' : 'Suspend'}
        </Button>
      </Header.Action>
    </Header.Root>
  );
}
