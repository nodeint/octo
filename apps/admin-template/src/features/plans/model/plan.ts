export const PLAN_STATUSES = ['active', 'archived'] as const;
export type PlanStatus = (typeof PLAN_STATUSES)[number];

export const PLAN_STATUS_LABELS: Readonly<Record<PlanStatus, string>> = {
  active: 'Active',
  archived: 'Archived',
};

/** A price list entry. Prices are whole US cents. */
export type Plan = Readonly<{
  id: string
  name: string
  description: string
  /** Cents per month. */
  monthlyPrice: number
  /** Cents per year. */
  yearlyPrice: number
  /** `null` means unlimited. */
  seatLimit: number | null
  features: readonly string[]
  status: PlanStatus
  createdAt: string
}>;

/** The fields an operator sets; the rest of a plan is set by the store. */
export type PlanDraft = Readonly<Pick<Plan, 'name' | 'description' | 'monthlyPrice' | 'yearlyPrice' | 'seatLimit' | 'features'>>;

export type PlanDraftField = keyof PlanDraft;
