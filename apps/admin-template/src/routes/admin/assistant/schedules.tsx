import { SchedulesView } from '../../../features/assistant/components/schedules-view';
import { listSchedules, type Schedule } from '../../../features/assistant/model/schedules';
import type { Route } from './+types/schedules';

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Assistant schedules' }];
}

export function loader(): { schedules: readonly Schedule[] } {
  return { schedules: listSchedules(Date.now()) };
}

export default function SchedulesPage({ loaderData }: Route.ComponentProps): React.JSX.Element {
  return <SchedulesView schedules={loaderData.schedules} />;
}
