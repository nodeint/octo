import type { Passkey, User } from '../../users/model/user';
import { type AccountActionResult, AccountRuleError, readText } from './account-action';

type SecurityField = 'currentPassword' | 'newPassword' | 'confirmPassword' | 'name' | 'code';

/** What the security action returns to the page. */
export type SecurityActionResult = AccountActionResult<SecurityField>;

/** A change the user asked for that the rules reject; `field` names the input at fault, if one is. */
export class SecurityRuleError extends AccountRuleError<SecurityField> {}

type SecurityOutcome = Readonly<{ user: User, message: string }>;

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSKEY_NAME_LENGTH = 50;
const CODE_PATTERN = /^\d{6}$/u;

function readSecret(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === 'string' ? value : '';
}

function updatePassword(user: User, form: FormData, now: Date): SecurityOutcome {
  const currentPassword = readSecret(form, 'currentPassword');
  const newPassword = readSecret(form, 'newPassword');
  const confirmPassword = readSecret(form, 'confirmPassword');
  // The template stores no password, so it cannot check the current one; it only requires that one is given.
  if (currentPassword === '') {
    throw new SecurityRuleError('Enter your current password.', 'currentPassword');
  }
  if (newPassword.length < MIN_PASSWORD_LENGTH) {
    throw new SecurityRuleError(`Use at least ${MIN_PASSWORD_LENGTH} characters.`, 'newPassword');
  }
  if (newPassword === currentPassword) {
    throw new SecurityRuleError('Choose a password you have not used just now.', 'newPassword');
  }
  if (confirmPassword !== newPassword) {
    throw new SecurityRuleError('The passwords do not match.', 'confirmPassword');
  }
  const security = { ...user.security, passwordUpdatedAt: now.toISOString() };
  return { user: { ...user, security }, message: 'Password updated.' };
}

function readPasskeyName(form: FormData): string {
  const name = readText(form, 'name');
  if (name === '') {
    throw new SecurityRuleError('Enter a name for this passkey.', 'name');
  }
  if (name.length > MAX_PASSKEY_NAME_LENGTH) {
    throw new SecurityRuleError(`Use at most ${MAX_PASSKEY_NAME_LENGTH} characters.`, 'name');
  }
  return name;
}

function requirePasskey(user: User, form: FormData): Passkey {
  const id = readText(form, 'id');
  const passkey = user.security.passkeys.find((other) => other.id === id);
  if (passkey === undefined) {
    throw new SecurityRuleError('This passkey is not on your account.');
  }
  return passkey;
}

function addPasskey(user: User, form: FormData, now: Date): SecurityOutcome {
  const name = readPasskeyName(form);
  // The template has no WebAuthn, so the passkey is only recorded.
  const passkey: Passkey = { id: `passkey-${now.getTime()}`, name, createdAt: now.toISOString(), lastUsedAt: null };
  const security = { ...user.security, passkeys: [...user.security.passkeys, passkey] };
  return { user: { ...user, security }, message: 'Passkey added.' };
}

function renamePasskey(user: User, form: FormData): SecurityOutcome {
  const target = requirePasskey(user, form);
  const name = readPasskeyName(form);
  const passkeys = user.security.passkeys.map((passkey) => (passkey === target ? { ...passkey, name } : passkey));
  return { user: { ...user, security: { ...user.security, passkeys } }, message: 'Passkey renamed.' };
}

function removePasskey(user: User, form: FormData): SecurityOutcome {
  const target = requirePasskey(user, form);
  const passkeys = user.security.passkeys.filter((passkey) => passkey !== target);
  return { user: { ...user, security: { ...user.security, passkeys } }, message: 'Passkey removed.' };
}

function addTwoStep(user: User, form: FormData): SecurityOutcome {
  if (user.security.isTwoStepEnabled) {
    throw new SecurityRuleError('Two-step verification is already on.');
  }
  // The template has no authenticator, so any complete code turns it on.
  if (!CODE_PATTERN.test(readText(form, 'code'))) {
    throw new SecurityRuleError('Enter the 6-digit code.', 'code');
  }
  return { user: { ...user, security: { ...user.security, isTwoStepEnabled: true } }, message: 'Two-step verification is on.' };
}

function removeTwoStep(user: User): SecurityOutcome {
  if (!user.security.isTwoStepEnabled) {
    throw new SecurityRuleError('Two-step verification is already off.');
  }
  return { user: { ...user, security: { ...user.security, isTwoStepEnabled: false } }, message: 'Two-step verification is off.' };
}

function signOutDevice(user: User, form: FormData): SecurityOutcome {
  const id = readText(form, 'id');
  const device = user.security.devices.find((other) => other.id === id);
  if (device === undefined) {
    throw new SecurityRuleError('This device is not signed in.');
  }
  if (device.isCurrent) {
    throw new SecurityRuleError('You cannot sign out of the device you are using here.');
  }
  const devices = user.security.devices.filter((other) => other !== device);
  return { user: { ...user, security: { ...user.security, devices } }, message: 'Signed out of the device.' };
}

/**
 * Applies the change a security form asks for.
 * Throws `SecurityRuleError` when the rules reject it.
 */
export function applySecurityForm(user: User, form: FormData, now: Date): SecurityOutcome {
  const intent = readText(form, 'intent');
  switch (intent) {
    case 'update-password': {
      return updatePassword(user, form, now);
    }
    case 'add-passkey': {
      return addPasskey(user, form, now);
    }
    case 'rename-passkey': {
      return renamePasskey(user, form);
    }
    case 'remove-passkey': {
      return removePasskey(user, form);
    }
    case 'add-two-step': {
      return addTwoStep(user, form);
    }
    case 'remove-two-step': {
      return removeTwoStep(user);
    }
    case 'sign-out-device': {
      return signOutDevice(user, form);
    }
    default: {
      throw new Error(`Unknown security action: ${intent}`);
    }
  }
}
