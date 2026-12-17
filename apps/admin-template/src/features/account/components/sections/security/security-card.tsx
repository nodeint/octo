import { ActionCard } from '../shared/action-card';

export const SECURITY_ACTION_PATH = '/admin/account/security';

type SecurityCardProps = Omit<React.ComponentProps<typeof ActionCard>, 'actionPath'>;

/** The form inside a security row's popover. */
export function SecurityCard(props: SecurityCardProps): React.JSX.Element {
  return <ActionCard {...props} actionPath={SECURITY_ACTION_PATH} />;
}
