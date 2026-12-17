import type { Plan } from '../../plans/model/plan';
import type { Invoice } from '../model/invoice';
import { type Subscription, toAmount } from '../model/subscription';

const MS_PER_DAY = 86_400_000;
const BILLING_PERIOD_DAYS = 30;
const MIN_INVOICES = 1;
const INVOICE_SPREAD = 6;
const INVOICE_STRIDE = 5;
const NUMBER_DIGITS = 4;

type SeedInvoice = Omit<Invoice, 'number'>;

/** Only the newest invoice reflects the subscription: unpaid when past due, void when canceled. */
function newestStatus(subscription: Subscription): Invoice['status'] {
  if (subscription.status === 'past_due') {
    return 'open';
  }
  return subscription.status === 'canceled' ? 'void' : 'paid';
}

/** The invoices of the subscription at `index`, 1 to 6, oldest first. */
type Billed = Readonly<{ subscription: Subscription, amount: number }>;

function createInvoices({ subscription, amount }: Billed, index: number, now: number): SeedInvoice[] {
  const count = MIN_INVOICES + ((index * INVOICE_STRIDE) % INVOICE_SPREAD);
  return Array.from({ length: count }, (_, position) => ({
    id: `inv-${subscription.id}-${position + 1}`,
    orgId: subscription.orgId,
    subscriptionId: subscription.id,
    amount,
    status: position === count - 1 ? newestStatus(subscription) : 'paid',
    issuedAt: new Date(now - (count - position) * BILLING_PERIOD_DAYS * MS_PER_DAY).toISOString(),
  }));
}

function requirePlan(subscription: Subscription, plans: readonly Plan[]): Plan {
  const plan = plans.find((candidate) => candidate.id === subscription.planId);
  if (plan === undefined) {
    throw new Error(`Subscription ${subscription.id} references missing plan ${subscription.planId}.`);
  }
  return plan;
}

/** A fixed list, numbered in order of the subscriptions, so every run of the demo shows the same invoices. */
export function createSeedInvoices(
  subscriptions: readonly Subscription[],
  plans: readonly Plan[],
  now: number,
): Invoice[] {
  const invoices: SeedInvoice[] = [];
  for (const [index, subscription] of subscriptions.entries()) {
    const amount = toAmount(subscription, requirePlan(subscription, plans));
    invoices.push(...createInvoices({ subscription, amount }, index, now));
  }
  return invoices.map((invoice, position) => ({
    ...invoice,
    number: `INV-${String(position + 1).padStart(NUMBER_DIGITS, '0')}`,
  }));
}
