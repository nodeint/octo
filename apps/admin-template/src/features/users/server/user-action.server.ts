import { isUserStatus } from '../model/user';
import { isUserIntent, type StatusEntry, type UserActionResult, type UserIntent } from '../model/user-action';
import { formatUserCount } from '../model/user-count';
import { isCompleteDraft, readText, readUserDraft } from '../model/user-rules';
import { createUser, deleteUsers, setUserStatuses, updateUser, UserRuleError } from './user-store.server';

function isStatusEntry(value: unknown): value is StatusEntry {
  return typeof value === 'object'
    && value !== null
    && 'id' in value
    && typeof value.id === 'string'
    && 'status' in value
    && isUserStatus(value.status);
}

function readStatusEntries(form: FormData): StatusEntry[] {
  const parsed: unknown = JSON.parse(readText(form, 'entries') || '[]');
  if (!Array.isArray(parsed) || !parsed.every(isStatusEntry)) {
    throw new UserRuleError('The request is malformed.');
  }
  return parsed;
}

/** A result for a draft that has no valid role, which the other rules cannot check. */
function missingRole(intent: UserIntent): UserActionResult {
  return { ok: false, intent, message: 'Check the highlighted fields.', fieldErrors: { role: 'Choose a role.' } };
}

async function runCreate(form: FormData): Promise<UserActionResult> {
  const draft = readUserDraft(form);
  if (!isCompleteDraft(draft)) {
    return missingRole('create');
  }
  const user = await createUser(draft);
  return { ok: true, intent: 'create', message: `${user.name} was added and invited.` };
}

async function runUpdate(form: FormData): Promise<UserActionResult> {
  const draft = readUserDraft(form);
  if (!isCompleteDraft(draft)) {
    return missingRole('update');
  }
  const user = await updateUser(readText(form, 'id'), draft);
  return { ok: true, intent: 'update', message: `${user.name} was updated.` };
}

async function runSetStatus(form: FormData): Promise<UserActionResult> {
  const entries = readStatusEntries(form);
  const previous = await setUserStatuses(entries);
  const verb = entries.some((entry) => entry.status === 'disabled') ? 'disabled' : 'enabled';
  return { ok: true, intent: 'set-status', message: `${formatUserCount(entries.length)} ${verb}.`, undo: previous };
}

async function runRestoreStatus(form: FormData): Promise<UserActionResult> {
  const entries = readStatusEntries(form);
  await setUserStatuses(entries);
  return { ok: true, intent: 'restore-status', message: `${formatUserCount(entries.length)} restored.` };
}

async function runDelete(form: FormData): Promise<UserActionResult> {
  const ids = form.getAll('id').filter((id) => typeof id === 'string');
  await deleteUsers(ids);
  return { ok: true, intent: 'delete', message: `${formatUserCount(ids.length)} deleted.` };
}

function runIntent(intent: UserIntent, form: FormData): Promise<UserActionResult> {
  switch (intent) {
    case 'create': {
      return runCreate(form);
    }
    case 'update': {
      return runUpdate(form);
    }
    case 'set-status': {
      return runSetStatus(form);
    }
    case 'restore-status': {
      return runRestoreStatus(form);
    }
    case 'delete': {
      return runDelete(form);
    }
    default: {
      const unreachable: never = intent;
      throw new Error(`Unhandled user intent: ${String(unreachable)}`);
    }
  }
}

/** Runs the change a form asks for. A broken rule is a result the page shows; anything else is an error. */
export async function handleUserAction(form: FormData): Promise<UserActionResult> {
  const intent = form.get('intent');
  if (!isUserIntent(intent)) {
    throw new Error('The request names an unknown user action.');
  }
  try {
    return await runIntent(intent, form);
  } catch (error) {
    if (error instanceof UserRuleError) {
      return { ok: false, intent, message: error.message, fieldErrors: error.fieldErrors };
    }
    throw error;
  }
}
