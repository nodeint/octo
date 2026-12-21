import { findScript, type ScriptId } from './scripts';

export type ScheduleStatus = 'active' | 'paused';

export const SCHEDULE_STATUS_LABELS: Readonly<Record<ScheduleStatus, string>> = { active: 'Active', paused: 'Paused' };

type ScheduleSample = Readonly<{
  id: string
  name: string
  scriptId: ScriptId
  frequency: string
  /** UTC hour of the run. */
  hour: number
  /** The days of the week it runs on, in UTC. */
  days: readonly Weekday[]
  status: ScheduleStatus
}>;

type Weekday = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat';

/** In the order of `Date.getUTCDay`, which counts from Sunday. */
const WEEKDAY_NAMES: readonly Weekday[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const WEEKDAYS: readonly Weekday[] = ['mon', 'tue', 'wed', 'thu', 'fri'];

/** Samples only: nothing runs them. */
const SAMPLES: readonly ScheduleSample[] = [
  {
    id: 'schedule-attention',
    name: 'Morning briefing',
    scriptId: 'attention',
    frequency: 'Every weekday at 08:00 UTC',
    hour: 8,
    days: WEEKDAYS,
    status: 'active',
  },
  {
    id: 'schedule-past-due',
    name: 'Past-due review',
    scriptId: 'past-due',
    frequency: 'Every Monday at 09:00 UTC',
    hour: 9,
    days: ['mon'],
    status: 'active',
  },
  {
    id: 'schedule-mrr',
    name: 'MRR snapshot',
    scriptId: 'mrr-by-plan',
    frequency: 'Every day at 18:00 UTC',
    hour: 18,
    days: WEEKDAY_NAMES,
    status: 'paused',
  },
];

export type Schedule = Readonly<{
  id: string
  name: string
  /** The label of the script it would run. */
  script: string
  frequency: string
  /** ISO time of the next run. */
  nextRunAt: string
  status: ScheduleStatus
}>;

const MS_PER_DAY = 86_400_000;
const MS_PER_HOUR = 3_600_000;
const DAYS_PER_WEEK = 7;

/** The first time after `now` that falls on one of the days at the hour, in UTC. */
function findNextRun(sample: ScheduleSample, now: number): number {
  const dayStart = now - (now % MS_PER_DAY);
  for (let offset = 0; offset <= DAYS_PER_WEEK; offset += 1) {
    const day = dayStart + offset * MS_PER_DAY;
    const time = day + sample.hour * MS_PER_HOUR;
    if (time > now && sample.days.includes(WEEKDAY_NAMES[new Date(day).getUTCDay()])) {
      return time;
    }
  }
  throw new Error(`Schedule ${sample.id} has no day to run on.`);
}

/** The sample schedules, with their next run counted from `now`. */
export function listSchedules(now: number): readonly Schedule[] {
  return SAMPLES.map((sample) => ({
    id: sample.id,
    name: sample.name,
    script: findScript(sample.scriptId).label,
    frequency: sample.frequency,
    nextRunAt: new Date(findNextRun(sample, now)).toISOString(),
    status: sample.status,
  }));
}
