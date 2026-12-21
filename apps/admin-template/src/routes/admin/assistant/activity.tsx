import { ActivityView } from '../../../features/assistant/components/activity-view';
import type { ActivityEntry } from '../../../features/assistant/model/activity';
import { listActivity } from '../../../features/assistant/server/assistant-store.server';
import type { Route } from './+types/activity';

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Assistant activity' }];
}

export function loader(): { entries: readonly ActivityEntry[], now: number } {
  return { entries: listActivity(), now: Date.now() };
}

export default function ActivityPage({ loaderData }: Route.ComponentProps): React.JSX.Element {
  return <ActivityView entries={loaderData.entries} now={loaderData.now} />;
}
