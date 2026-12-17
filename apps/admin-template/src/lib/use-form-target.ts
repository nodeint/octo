import * as React from 'react';

type FormState<Target> = Readonly<{ target: Target | null, isOpen: boolean }>;

function closeState<Target>(state: FormState<Target>): FormState<Target> {
  return { ...state, isOpen: false };
}

export type FormTarget<Target> = Readonly<{
  /** What the form edits, or `null` for a new one. A closed form keeps it while the dialog animates out. */
  target: Target | null
  isOpen: boolean
  open: (target: Target | null) => void
  close: () => void
}>;

/** Whether a create-or-edit dialog is open, and for which record. */
export function useFormTarget<Target>(): FormTarget<Target> {
  const [state, setState] = React.useState<FormState<Target>>({ target: null, isOpen: false });
  const open = React.useCallback((target: Target | null) => setState({ target, isOpen: true }), []);
  const close = React.useCallback(() => setState(closeState), []);
  return { ...state, open, close };
}
