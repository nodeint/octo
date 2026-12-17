import { applySecurityForm, type SecurityActionResult,SecurityRuleError } from '../../features/account/model/security';
import { updateCurrentUser } from '../../features/users/server/user-store.server';
import type { Route } from './+types/account-security';

/** Changes the signed-in user's own sign-in methods and sessions. The user comes from the server. */
export async function action({ request }: Route.ActionArgs): Promise<SecurityActionResult> {
  const form = await request.formData();
  let message = '';
  try {
    await updateCurrentUser((user) => {
      const outcome = applySecurityForm(user, form, new Date());
      message = outcome.message;
      return outcome.user;
    });
  } catch (error) {
    if (!(error instanceof SecurityRuleError)) {
      throw error;
    }
    const fieldErrors = error.field === null ? {} : { [error.field]: error.message };
    return { ok: false, message: error.message, fieldErrors };
  }
  return { ok: true, message };
}
