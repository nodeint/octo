import { readText, runAction } from '../../../lib/action';
import { isOrganizationStatus } from '../model/organization';
import {
  isOrganizationIntent,
  type OrganizationActionResult,
  type OrganizationIntent,
} from '../model/organization-action';
import { readOrganizationInput } from '../model/organization-rules';
import { createOrganization, setOrganizationStatus, updateOrganization } from './organization-store.server';

async function runIntent(intent: OrganizationIntent, form: FormData): Promise<OrganizationActionResult> {
  switch (intent) {
    case 'create': {
      const organization = await createOrganization(readOrganizationInput(form));
      return { ok: true, intent, message: `${organization.name} was created.` };
    }
    case 'update': {
      const organization = await updateOrganization(readText(form, 'id'), readOrganizationInput(form));
      return { ok: true, intent, message: `${organization.name} was updated.` };
    }
    case 'set-status': {
      const status = form.get('status');
      if (!isOrganizationStatus(status)) {
        throw new Error('The request names an unknown organization status.');
      }
      const organization = await setOrganizationStatus(readText(form, 'id'), status);
      const verb = status === 'suspended' ? 'suspended' : 'reactivated';
      return { ok: true, intent, message: `${organization.name} was ${verb}.` };
    }
    default: {
      const unreachable: never = intent;
      throw new Error(`Unhandled organization intent: ${String(unreachable)}`);
    }
  }
}

/** Runs the change a form asks for. A broken rule is a result the page shows; anything else is an error. */
export function handleOrganizationAction(form: FormData): Promise<OrganizationActionResult> {
  return runAction(form, {
    isIntent: isOrganizationIntent,
    run: (intent) => runIntent(intent, form),
    subject: 'organization action',
  });
}
