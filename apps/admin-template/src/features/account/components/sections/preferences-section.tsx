import { Separator } from '@workspace/ds/separator';
import { Stack } from '@workspace/ds/stack';
import { type ThemeProvider, useTheme } from '@workspace/ds/theme-provider';
import * as React from 'react';

import {
  isLanguage,
  isTimeZone,
  LANGUAGES,
  TIME_ZONES,
  type User,
  type UserPreferences,
} from '../../../users/model/user';
import { OptionSelect } from '../../../users/shared/option-select';
import { PreferenceLine } from './preferences/preference-line';
import { SectionRow } from './shared/section-row';
import { useAccountSubmit } from './shared/use-account-submit';
import { useIsMobile } from './shared/use-is-mobile';

const THEME_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
] as const satisfies readonly { value: ThemeProvider.Mode, label: string }[];

/** The preferences being saved, so a select shows the choice at once instead of the old one until the save ends. */
function readPending(form: FormData | undefined, saved: UserPreferences): UserPreferences {
  const language = form?.get('language');
  const timeZone = form?.get('timeZone');
  return {
    language: isLanguage(language) ? language : saved.language,
    timeZone: isTimeZone(timeZone) ? timeZone : saved.timeZone,
  };
}

export function PreferencesSection({ user }: { user: User }): React.JSX.Element {
  const isMobile = useIsMobile();
  const { mode, setMode } = useTheme();
  const fetcher = useAccountSubmit();
  const preferences = readPending(fetcher.formData, user.preferences);

  function save(change: Partial<UserPreferences>): void {
    void fetcher.submit({ ...preferences, ...change }, { method: 'post', action: '/admin/account/preferences' });
  }

  return (
    <Stack gap="0">
      <SectionRow label="Language and time zone" isMobile={isMobile}>
        <PreferenceLine label="Language">
          <OptionSelect
            aria-label="Language"
            width="md"
            options={LANGUAGES}
            value={preferences.language}
            onValueChange={(language) => save({ language })}
          />
        </PreferenceLine>
        <PreferenceLine label="Time zone">
          <OptionSelect
            aria-label="Time zone"
            width="md"
            options={TIME_ZONES}
            value={preferences.timeZone}
            onValueChange={(timeZone) => save({ timeZone })}
          />
        </PreferenceLine>
      </SectionRow>
      <Separator orientation="horizontal" />
      <SectionRow label="Appearance" isMobile={isMobile}>
        <PreferenceLine label="Theme">
          <OptionSelect
            aria-label="Theme"
            width="md"
            options={THEME_OPTIONS}
            value={mode}
            onValueChange={(next) => setMode(next)}
          />
        </PreferenceLine>
      </SectionRow>
    </Stack>
  );
}
