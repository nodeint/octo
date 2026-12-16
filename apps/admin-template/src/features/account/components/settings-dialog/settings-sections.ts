import type { Icon } from '@workspace/ds/icon';

import type { User } from '../../../users/model/user';
import type { SettingsSectionId } from '../../model/settings-location';
import { PreferencesSection } from '../sections/preferences-section';
import { ProfileSection } from '../sections/profile-section';
import { SecuritySection } from '../sections/security-section';

type SettingsSectionEntry = Readonly<{
  label: string
  icon: Icon.Props['name']
  Content: React.ComponentType<{ user: User }>
}>;

/** What the dialog shows for each section, in menu order. */
export const SETTINGS_SECTIONS = {
  profile: { label: 'Profile', icon: 'user', Content: ProfileSection },
  security: { label: 'Security', icon: 'shield-check', Content: SecuritySection },
  preferences: { label: 'Preferences', icon: 'settings', Content: PreferencesSection },
} as const satisfies Record<SettingsSectionId, SettingsSectionEntry>;
