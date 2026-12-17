import type { BreadcrumbHandle } from '../../../components/route-breadcrumb';

/** Only the breadcrumb of the section; without a component React Router renders the child route in its place. */
export const handle = { breadcrumb: 'Organizations' } satisfies BreadcrumbHandle;
