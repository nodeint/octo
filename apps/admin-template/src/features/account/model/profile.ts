import type { ConnectionProvider, User } from '../../users/model/user';

type ProfileField = 'firstName' | 'avatar' | 'phone';

/** What the profile action returns to the page. */
export type ProfileActionResult =
  | Readonly<{ ok: true, message: string }>
  | Readonly<{ ok: false, message: string, fieldErrors: Readonly<Partial<Record<ProfileField, string>>> }>;

/** A change the user asked for that the rules reject; `field` names the input at fault, if one is. */
export class ProfileRuleError extends Error {
  public readonly field: ProfileField | null;

  constructor(message: string, field: ProfileField | null = null) {
    super(message);
    this.name = 'ProfileRuleError';
    this.field = field;
  }
}

type ProfileOutcome = Readonly<{ user: User, message: string }>;

const AVATAR_PATTERN = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/u;
const MAX_AVATAR_LENGTH = 512_000;
const PHONE_SEPARATORS = /[\s().-]/gu;
const E164_PATTERN = /^\+[1-9]\d{6,14}$/u;

function readText(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function readAvatar(form: FormData): string | null {
  const avatar = readText(form, 'avatar');
  if (avatar === '') {
    return null;
  }
  if (!AVATAR_PATTERN.test(avatar) || avatar.length > MAX_AVATAR_LENGTH) {
    throw new ProfileRuleError('This picture cannot be used. Try another one.', 'avatar');
  }
  return avatar;
}

function updateProfile(user: User, form: FormData): ProfileOutcome {
  const firstName = readText(form, 'firstName');
  const lastName = readText(form, 'lastName');
  if (firstName === '') {
    throw new ProfileRuleError('Enter a first name.', 'firstName');
  }
  const name = lastName === '' ? firstName : `${firstName} ${lastName}`;
  return { user: { ...user, name, firstName, lastName, avatarUrl: readAvatar(form) }, message: 'Profile updated.' };
}

function addPhone(user: User, form: FormData): ProfileOutcome {
  const phone = readText(form, 'phone').replace(PHONE_SEPARATORS, '');
  if (!E164_PATTERN.test(phone)) {
    throw new ProfileRuleError('Enter a phone number with its country code, such as +84 912 345 678.', 'phone');
  }
  if (user.phones.includes(phone)) {
    throw new ProfileRuleError('You already added this phone number.', 'phone');
  }
  return { user: { ...user, phones: [...user.phones, phone] }, message: 'Phone number added.' };
}

function requirePhone(user: User, form: FormData): string {
  const phone = readText(form, 'phone');
  if (!user.phones.includes(phone)) {
    throw new ProfileRuleError(`Phone number ${phone} is not on your account.`);
  }
  return phone;
}

function setPrimaryPhone(user: User, form: FormData): ProfileOutcome {
  const phone = requirePhone(user, form);
  const others = user.phones.filter((other) => other !== phone);
  return { user: { ...user, phones: [phone, ...others] }, message: 'Primary phone number updated.' };
}

function removePhone(user: User, form: FormData): ProfileOutcome {
  const phone = requirePhone(user, form);
  return { user: { ...user, phones: user.phones.filter((other) => other !== phone) }, message: 'Phone number removed.' };
}

function connect(user: User, provider: ConnectionProvider): ProfileOutcome {
  if (user.connectedAccounts.some((account) => account.provider === provider)) {
    throw new ProfileRuleError('This account is already connected.');
  }
  // The template has no OAuth, so the connected account takes the user's own email.
  const connectedAccounts = [...user.connectedAccounts, { provider, email: user.email }];
  return { user: { ...user, connectedAccounts }, message: 'Account connected.' };
}

function disconnect(user: User, provider: ConnectionProvider): ProfileOutcome {
  const connectedAccounts = user.connectedAccounts.filter((account) => account.provider !== provider);
  if (connectedAccounts.length === user.connectedAccounts.length) {
    throw new ProfileRuleError('This account is not connected.');
  }
  return { user: { ...user, connectedAccounts }, message: 'Account disconnected.' };
}

/**
 * Applies the change a profile form asks for.
 * Throws `ProfileRuleError` when the rules reject it. `readProvider` throws for a provider that does not exist.
 */
export function applyProfileForm(
  user: User,
  form: FormData,
  readProvider: (value: string) => ConnectionProvider,
): ProfileOutcome {
  const intent = readText(form, 'intent');
  switch (intent) {
    case 'update-profile': {
      return updateProfile(user, form);
    }
    case 'add-phone': {
      return addPhone(user, form);
    }
    case 'set-primary-phone': {
      return setPrimaryPhone(user, form);
    }
    case 'remove-phone': {
      return removePhone(user, form);
    }
    case 'connect': {
      return connect(user, readProvider(readText(form, 'provider')));
    }
    case 'disconnect': {
      return disconnect(user, readProvider(readText(form, 'provider')));
    }
    default: {
      throw new Error(`Unknown profile action: ${intent}`);
    }
  }
}
