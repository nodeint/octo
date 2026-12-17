import * as React from 'react';

import type { Plan } from '../model/plan';

type FormState = Readonly<{ plan: Plan | null, isOpen: boolean }>;

const CLOSED: FormState = { plan: null, isOpen: false };

function closeState(state: FormState): FormState {
  return { ...state, isOpen: false };
}

export type PlanForm = Readonly<{
  /** The plan being edited, or `null` for a new one. A closed form keeps it while the dialog animates out. */
  plan: Plan | null
  isOpen: boolean
  open: (plan: Plan | null) => void
  close: () => void
}>;

/** Whether the plan form dialog is open, and for which plan. */
export function usePlanForm(): PlanForm {
  const [state, setState] = React.useState<FormState>(CLOSED);
  const open = React.useCallback((plan: Plan | null) => setState({ plan, isOpen: true }), []);
  const close = React.useCallback(() => setState(closeState), []);
  return { ...state, open, close };
}
