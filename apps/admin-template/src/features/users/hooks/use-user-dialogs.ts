import * as React from 'react';

import type { User } from '../model/user';

type PanelState = Readonly<{ user: User | null, isOpen: boolean }>;
type RemovalState = Readonly<{ ids: readonly string[], subject: string, isOpen: boolean }>;

const CLOSED_PANEL: PanelState = { user: null, isOpen: false };
const CLOSED_REMOVAL: RemovalState = { ids: [], subject: '', isOpen: false };

function closePanel(state: PanelState): PanelState {
  return { ...state, isOpen: false };
}

function closeRemovalState(state: RemovalState): RemovalState {
  return { ...state, isOpen: false };
}

export type UserDialogs = Readonly<{
  form: PanelState
  detail: PanelState
  removal: RemovalState
  openForm: (user: User | null) => void
  openDetail: (user: User) => void
  openRemoval: (ids: readonly string[], subject: string) => void
  closeForm: () => void
  closeDetail: () => void
  closeRemoval: () => void
  closeAfterChange: () => void
}>;

/**
 * Which of the form dialog, the details drawer and the delete dialog is open, and for whom. A closed panel keeps
 * its user, so its content does not vanish while it animates out.
 */
export function useUserDialogs(): UserDialogs {
  const [form, setForm] = React.useState<PanelState>(CLOSED_PANEL);
  const [detail, setDetail] = React.useState<PanelState>(CLOSED_PANEL);
  const [removal, setRemoval] = React.useState<RemovalState>(CLOSED_REMOVAL);

  const openForm = React.useCallback((user: User | null) => setForm({ user, isOpen: true }), []);
  const openDetail = React.useCallback((user: User) => setDetail({ user, isOpen: true }), []);
  const openRemoval = React.useCallback((ids: readonly string[], subject: string) => {
    setRemoval({ ids, subject, isOpen: true });
  }, []);

  const closeForm = React.useCallback(() => setForm(closePanel), []);
  const closeDetail = React.useCallback(() => setDetail(closePanel), []);
  const closeRemoval = React.useCallback(() => setRemoval(closeRemovalState), []);

  const closeAfterChange = React.useCallback(() => {
    closeForm();
    closeRemoval();
  }, [closeForm, closeRemoval]);

  return {
    form,
    detail,
    removal,
    openForm,
    openDetail,
    openRemoval,
    closeForm,
    closeDetail,
    closeRemoval,
    closeAfterChange,
  };
}
