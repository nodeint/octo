import type { User } from '../../users/model/user';
import { isLanguage, isTimeZone } from '../../users/model/user';
import { type AccountActionResult, AccountRuleError, readText } from './account-action';

type PreferencesField = 'language' | 'timeZone';

/** What the preferences action returns to the page. */
export type PreferencesActionResult = AccountActionResult<PreferencesField>;

/** A change the user asked for that the rules reject; `field` names the input at fault, if one is. */
export class PreferencesRuleError extends AccountRuleError<PreferencesField> {}

/**
 * Applies the language and time zone a preferences form carries.
 * Throws `PreferencesRuleError` when either is not one the app offers.
 */
export function applyPreferencesForm(user: User, form: FormData): User {
  const language = readText(form, 'language');
  const timeZone = readText(form, 'timeZone');
  if (!isLanguage(language)) {
    throw new PreferencesRuleError('Choose one of the available languages.', 'language');
  }
  if (!isTimeZone(timeZone)) {
    throw new PreferencesRuleError('Choose one of the available time zones.', 'timeZone');
  }
  return { ...user, preferences: { language, timeZone } };
}
