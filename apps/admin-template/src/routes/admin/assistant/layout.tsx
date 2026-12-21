import { Outlet } from 'react-router';

import type { BreadcrumbHandle } from '../../../components/route-breadcrumb';
import { AssistantFrame } from '../../../features/assistant/components/assistant-frame';

export const handle = { breadcrumb: 'Assistant' } satisfies BreadcrumbHandle;

/** The title and the tabs the three assistant pages share. Each tab is a route of its own. */
export default function AssistantLayout(): React.JSX.Element {
  return <AssistantFrame><Outlet /></AssistantFrame>;
}
