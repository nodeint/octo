import { type Conversation, toConversationId, type Turn } from '../model/conversation';
import { findScript, type ScriptId } from '../model/scripts';
import { buildAnswer } from './scripted-answers.server';

const MS_PER_MINUTE = 60_000;
const MS_PER_HOUR = 3_600_000;
const PAST_DUE_MINUTES_AGO = 25;
const MRR_HOURS_AGO = 5;
const INVITATIONS_HOURS_AGO = 30;

type Sample = Readonly<{ scriptId: ScriptId, ageMs: number }>;

/** Newest first. Each conversation holds one finished lookup, taken from the records as they are at the seed. */
const SAMPLES: readonly Sample[] = [
  { scriptId: 'past-due', ageMs: PAST_DUE_MINUTES_AGO * MS_PER_MINUTE },
  { scriptId: 'mrr-by-plan', ageMs: MRR_HOURS_AGO * MS_PER_HOUR },
  { scriptId: 'pending-invitations', ageMs: INVITATIONS_HOURS_AGO * MS_PER_HOUR },
];

function toConversation({ scriptId, ageMs }: Sample, index: number, now: number): Conversation {
  const { label } = findScript(scriptId);
  const id = toConversationId(index + 1);
  const turn: Turn = {
    id: `${id}-turn-1`,
    message: label,
    scriptId,
    answer: { status: 'completed', items: buildAnswer(scriptId) },
  };
  return { id, title: label, updatedAt: new Date(now - ageMs).toISOString(), turns: [turn], proposals: [] };
}

/** The conversations of a fresh store, which hold lookups only. */
export function createSeedConversations(now: number): Conversation[] {
  return SAMPLES.map((sample, index) => toConversation(sample, index, now));
}
