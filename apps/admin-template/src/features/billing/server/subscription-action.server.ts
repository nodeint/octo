import { readText, runAction } from '../../../lib/action';
import { type BillingActionResult, type BillingIntent, isBillingIntent } from '../model/billing-action';
import { isBillingInterval } from '../model/subscription';
import { cancelSubscription, changeSubscription } from './subscription-store.server';

async function runIntent(intent: BillingIntent, form: FormData): Promise<BillingActionResult> {
  const id = readText(form, 'id');
  switch (intent) {
    case 'change-plan': {
      const interval = form.get('interval');
      if (!isBillingInterval(interval)) {
        throw new Error('The request names an unknown billing interval.');
      }
      await changeSubscription(id, { planId: readText(form, 'planId'), interval });
      return { ok: true, intent, message: 'The subscription was updated.' };
    }
    case 'cancel': {
      await cancelSubscription(id);
      return { ok: true, intent, message: 'The subscription was canceled.' };
    }
    default: {
      const unreachable: never = intent;
      throw new Error(`Unhandled billing intent: ${String(unreachable)}`);
    }
  }
}

/** Runs the change a form asks for. A broken rule is a result the page shows; anything else is an error. */
export function handleBillingAction(form: FormData): Promise<BillingActionResult> {
  return runAction(form, {
    isIntent: isBillingIntent,
    run: (intent) => runIntent(intent, form),
    subject: 'billing action',
  });
}
