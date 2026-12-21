export const NEW_CHAT_PATH = '/admin/assistant';
export const CONVERSATION_PATH = '/admin/assistant/conversations';
export const ACTIVITY_PATH = '/admin/assistant/activity';
export const SCHEDULES_PATH = '/admin/assistant/schedules';
export const ANSWER_ENDPOINT = '/admin/assistant/v1/responses';

export type AssistantTab = 'chat' | 'activity' | 'schedules';

/** The tab a path belongs to: the chat owns its new and saved paths. */
export function findTab(pathname: string): AssistantTab {
  if (pathname === ACTIVITY_PATH) {
    return 'activity';
  }
  return pathname === SCHEDULES_PATH ? 'schedules' : 'chat';
}
