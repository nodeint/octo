export const NEW_CHAT_PATH = '/admin/assistant';
export const CONVERSATION_PATH = '/admin/assistant/conversations';
export const ACTIVITY_PATH = '/admin/assistant/activity';
export const SCHEDULES_PATH = '/admin/assistant/schedules';
export const ANSWER_ENDPOINT = '/admin/assistant/v1/responses';

export type AssistantTab = 'chat' | 'activity' | 'schedules';

/** The tab a path belongs to: the chat owns its new and saved paths. Other pages belong to none. */
export function findTab(pathname: string): AssistantTab | undefined {
  if (pathname === ACTIVITY_PATH) {
    return 'activity';
  }
  if (pathname === SCHEDULES_PATH) {
    return 'schedules';
  }
  return pathname === NEW_CHAT_PATH || pathname.startsWith(`${CONVERSATION_PATH}/`) ? 'chat' : undefined;
}
