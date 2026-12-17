import type { Plan } from '../model/plan';

const MS_PER_DAY = 86_400_000;
const SEED_SPACING_DAYS = 90;

/** Each price is yearly = 10 × monthly, a two-month discount. */
const SEED_PLANS: readonly Omit<Plan, 'createdAt'>[] = [
  {
    id: 'plan-001',
    name: 'Free',
    description: 'For trying the product with a small team.',
    monthlyPrice: 0,
    yearlyPrice: 0,
    seatLimit: 3,
    features: ['Up to 3 seats', '1 project', 'Community support'],
    status: 'active',
  },
  {
    id: 'plan-002',
    name: 'Starter',
    description: 'For growing teams that need the essentials.',
    monthlyPrice: 2900,
    yearlyPrice: 29_000,
    seatLimit: 10,
    features: ['Up to 10 seats', 'Unlimited projects', 'Email support', 'Basic analytics'],
    status: 'active',
  },
  {
    id: 'plan-003',
    name: 'Business',
    description: 'For companies that need control and scale.',
    monthlyPrice: 9900,
    yearlyPrice: 99_000,
    seatLimit: 50,
    features: ['Up to 50 seats', 'Unlimited projects', 'Priority support', 'Advanced analytics', 'Single sign-on'],
    status: 'active',
  },
  {
    id: 'plan-004',
    name: 'Legacy',
    description: 'The old flat-rate plan, kept for existing customers.',
    monthlyPrice: 4900,
    yearlyPrice: 49_000,
    seatLimit: null,
    features: ['Unlimited seats', 'Email support'],
    status: 'archived',
  },
];

export const SEED_PLAN_COUNT = SEED_PLANS.length;

/** The deterministic plan catalog; `now` only anchors the creation dates. */
export function createSeedPlans(now: number): Plan[] {
  return SEED_PLANS.map((plan, index) => ({
    ...plan,
    createdAt: new Date(now - (SEED_PLANS.length - index) * SEED_SPACING_DAYS * MS_PER_DAY).toISOString(),
  }));
}

const ID_DIGITS = 3;

/** The id of the plan with this 1-based number. */
export function toPlanId(number: number): string {
  return `plan-${String(number).padStart(ID_DIGITS, '0')}`;
}
