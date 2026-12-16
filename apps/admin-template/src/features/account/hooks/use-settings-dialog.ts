import * as React from 'react';
import { useLocation, useNavigate } from 'react-router';

import { parseSettingsHash, type SettingsSectionId, toSettingsHash } from '../model/settings-location';

/** Marks a history entry pushed by `open`, so closing can go back to the entry before it. */
const OPENED_STATE = { openedSettings: true } as const;

function wasOpenedHere(state: unknown): boolean {
  return typeof state === 'object' && state !== null && 'openedSettings' in state;
}

type SettingsDialogState = Readonly<{
  /** The open section, or `null` while the dialog is closed. */
  section: SettingsSectionId | null
  open: () => void
  select: (section: SettingsSectionId) => void
  close: () => void
}>;

/** The settings dialog's state, held in the URL hash so it can be linked to and closed with the Back button. */
export function useSettingsDialog(): SettingsDialogState {
  const location = useLocation();
  const { search, hash } = location;
  const navigate = useNavigate();
  const locationState: unknown = location.state;

  const open = React.useCallback(() => {
    void navigate({ search, hash: toSettingsHash() }, { state: OPENED_STATE, preventScrollReset: true });
  }, [navigate, search]);

  const select = React.useCallback((section: SettingsSectionId) => {
    void navigate(
      { search, hash: toSettingsHash(section) },
      { replace: true, state: locationState, preventScrollReset: true }
    );
  }, [navigate, search, locationState]);

  const close = React.useCallback(() => {
    // A deep link has no entry of ours behind it; going back would leave the app.
    if (wasOpenedHere(locationState)) {
      void navigate(-1);
      return;
    }
    void navigate({ search, hash: '' }, { replace: true, preventScrollReset: true });
  }, [navigate, search, locationState]);

  return { section: parseSettingsHash(hash), open, select, close };
}
