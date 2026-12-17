import { readText, runAction } from '../../../lib/action';
import { isPlanIntent, type PlanActionResult, type PlanIntent } from '../model/plan-action';
import { readPlanInput } from '../model/plan-rules';
import { createPlan, setPlanStatus, updatePlan } from './plan-store.server';

async function runIntent(intent: PlanIntent, form: FormData): Promise<PlanActionResult> {
  switch (intent) {
    case 'create': {
      const plan = await createPlan(readPlanInput(form));
      return { ok: true, intent, message: `${plan.name} was created.` };
    }
    case 'update': {
      const plan = await updatePlan(readText(form, 'id'), readPlanInput(form));
      return { ok: true, intent, message: `${plan.name} was updated.` };
    }
    case 'archive': {
      const plan = await setPlanStatus(readText(form, 'id'), 'archived');
      return { ok: true, intent, message: `${plan.name} was archived.` };
    }
    case 'unarchive': {
      const plan = await setPlanStatus(readText(form, 'id'), 'active');
      return { ok: true, intent, message: `${plan.name} was unarchived.` };
    }
    default: {
      const unreachable: never = intent;
      throw new Error(`Unhandled plan intent: ${String(unreachable)}`);
    }
  }
}

/** Runs the change a form asks for. A broken rule is a result the page shows; anything else is an error. */
export function handlePlanAction(form: FormData): Promise<PlanActionResult> {
  return runAction(form, {
    isIntent: isPlanIntent,
    run: (intent) => runIntent(intent, form),
    subject: 'plan action',
  });
}
