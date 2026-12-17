import { ActionCard, toErrors } from '../shared/action-card';
import { PROFILE_ACTION_PATH } from './use-profile-submit';

export { toErrors };

type ProfileCardProps = Omit<React.ComponentProps<typeof ActionCard>, 'actionPath'>;

/** The form inside a profile row's popover. */
export function ProfileCard(props: ProfileCardProps): React.JSX.Element {
  return <ActionCard {...props} actionPath={PROFILE_ACTION_PATH} />;
}
