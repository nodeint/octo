import type { Dot } from '@workspace/ds/dot';

import type { UserStatus } from '../model/user';

/** A status, or `all` for the total across every status. */
export type StatusKey = UserStatus | 'all';

/** The color of each status, shared by the status badge, the tab badges, and the stat dots. */
export const STATUS_TONES: Readonly<Record<StatusKey, Dot.Tone>> = {
  all: 'primary',
  active: 'success',
  invited: 'info',
  disabled: 'base',
};
