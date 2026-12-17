import {
  applyPreferencesForm,
  type PreferencesActionResult,
  PreferencesRuleError,
} from '../../features/account/model/preferences';
import { updateCurrentUser } from '../../features/users/server/user-store.server';
import type { Route } from './+types/account-preferences';

/** Changes the signed-in user's own preferences. The user comes from the server, never from the form. */
export async function action({ request }: Route.ActionArgs): Promise<PreferencesActionResult> {
  const form = await request.formData();
  try {
    await updateCurrentUser((user) => applyPreferencesForm(user, form));
  } catch (error) {
    if (!(error instanceof PreferencesRuleError)) {
      throw error;
    }
    const fieldErrors = error.field === null ? {} : { [error.field]: error.message };
    return { ok: false, message: error.message, fieldErrors };
  }
  return { ok: true, message: 'Preferences saved.' };
}
