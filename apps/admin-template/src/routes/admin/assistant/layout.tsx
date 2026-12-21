import { Outlet } from 'react-router';

import type { BreadcrumbHandle } from '../../../components/route-breadcrumb';

export const handle = { breadcrumb: 'Assistant' } satisfies BreadcrumbHandle;

/** The assistant pages. Each is a route of its own, and the sidebar group links them. */
export default function AssistantLayout(): React.JSX.Element {
  return <Outlet />;
}
