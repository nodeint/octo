import { RowActionsMenu } from '../../../components/row-actions-menu';
import type { Organization } from '../model/organization';

type OrganizationActionsMenuProps = Readonly<{
  organization: Organization
  isBusy: boolean
  onEdit: (organization: Organization) => void
  onSetSuspended: (organization: Organization, isSuspended: boolean) => void
}>;

/** The row menu: a button that opens the actions of one organization. */
export function OrganizationActionsMenu(props: OrganizationActionsMenuProps): React.JSX.Element {
  const { organization, isBusy, onEdit, onSetSuspended } = props;
  const isSuspended = organization.status === 'suspended';
  return (
    <RowActionsMenu
      subject={organization.name}
      disabled={isBusy}
      actions={[
        { label: 'Edit organization', onSelect: () => onEdit(organization) },
        {
          label: isSuspended ? 'Reactivate organization' : 'Suspend organization',
          onSelect: () => onSetSuspended(organization, !isSuspended),
        },
      ]}
    />
  );
}
