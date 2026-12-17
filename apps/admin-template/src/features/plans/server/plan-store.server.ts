import { RuleError } from '../../../lib/action';
import { getMockStore, simulateLatency } from '../../../lib/mock-store.server';
import type { Plan, PlanStatus } from '../model/plan';
import { type PlanList, type PlanQuery, queryPlans } from '../model/plan-query';
import { explainBlockedArchive, type PlanInput, validatePlanInput } from '../model/plan-rules';
import { createSeedPlans, SEED_PLAN_COUNT, toPlanId } from './plan-seed';

type Store = { plans: Plan[], nextNumber: number };

declare module '../../../lib/mock-store.server' {
  interface MockStores {
    plans: Store
  }
}

function getStore(): Store {
  return getMockStore('plans', () => ({ plans: createSeedPlans(Date.now()), nextNumber: SEED_PLAN_COUNT + 1 }));
}

function requirePlan(id: string): Plan {
  const found = findPlan(id);
  if (found === undefined) {
    throw new RuleError(`Plan ${id} no longer exists.`);
  }
  return found;
}

/** The plan with this id, or `undefined`. Reads without waiting, for code that is already part of a request. */
export function findPlan(id: string): Plan | undefined {
  return getStore().plans.find((plan) => plan.id === id);
}

/** The plans an organization can be put on. Reads without waiting, like {@link findPlan}. */
export function listActivePlans(): readonly Plan[] {
  return getStore().plans.filter((plan) => plan.status === 'active');
}

/** Every plan, archived ones included. Reads without waiting, like {@link findPlan}. */
export function listAllPlans(): readonly Plan[] {
  return getStore().plans;
}

export async function listPlans(query: PlanQuery): Promise<PlanList> {
  await simulateLatency();
  return queryPlans(getStore().plans, query);
}

export async function createPlan(input: PlanInput): Promise<Plan> {
  await simulateLatency();
  const store = getStore();
  const { draft, errors } = validatePlanInput(input, store.plans);
  if (draft === null) {
    throw new RuleError('Check the highlighted fields.', errors);
  }
  const plan: Plan = {
    id: toPlanId(store.nextNumber),
    ...draft,
    status: 'active',
    createdAt: new Date().toISOString(),
  };
  store.nextNumber += 1;
  store.plans.unshift(plan);
  return plan;
}

export async function updatePlan(id: string, input: PlanInput): Promise<Plan> {
  await simulateLatency();
  const store = getStore();
  const current = requirePlan(id);
  const { draft, errors } = validatePlanInput(input, store.plans, id);
  if (draft === null) {
    throw new RuleError('Check the highlighted fields.', errors);
  }
  const updated: Plan = { ...current, ...draft };
  store.plans = store.plans.map((plan) => (plan.id === id ? updated : plan));
  return updated;
}

/** Archives or unarchives a plan. The last active plan cannot be archived. */
export async function setPlanStatus(id: string, status: PlanStatus): Promise<Plan> {
  await simulateLatency();
  const store = getStore();
  const current = requirePlan(id);
  if (status === 'archived') {
    const blocked = explainBlockedArchive(store.plans, current);
    if (blocked !== null) {
      throw new RuleError(blocked);
    }
  }
  const updated: Plan = { ...current, status };
  store.plans = store.plans.map((plan) => (plan.id === id ? updated : plan));
  return updated;
}
