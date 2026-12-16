import { applyProfileForm, type ProfileActionResult, ProfileRuleError } from '../../features/account/model/profile';
import { CONNECTION_PROVIDERS, type ConnectionProvider } from '../../features/users/model/user';
import { updateCurrentUser } from '../../features/users/server/user-store.server';
import type { Route } from './+types/account-profile';

function requireProvider(value: string): ConnectionProvider {
  const provider = CONNECTION_PROVIDERS.find((candidate) => candidate === value);
  if (provider === undefined) {
    throw new ProfileRuleError(`Unknown provider: ${value}`);
  }
  return provider;
}

/** Changes the signed-in user's own profile. The user comes from the server, never from the form. */
export async function action({ request }: Route.ActionArgs): Promise<ProfileActionResult> {
  const form = await request.formData();
  let message = '';
  try {
    await updateCurrentUser((user) => {
      const outcome = applyProfileForm(user, form, requireProvider);
      message = outcome.message;
      return outcome.user;
    });
  } catch (error) {
    if (!(error instanceof ProfileRuleError)) {
      throw error;
    }
    const fieldErrors = error.field === null ? {} : { [error.field]: error.message };
    return { ok: false, message: error.message, fieldErrors };
  }
  return { ok: true, message };
}
