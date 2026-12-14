import { Breadcrumb } from '@workspace/ds/breadcrumb';
import { Fragment } from 'react';
import { Link, useMatches } from 'react-router';

/** Exported by a route module as `handle` to add a crumb for that route. */
export type BreadcrumbHandle = { readonly breadcrumb: string };

function hasBreadcrumb(handle: unknown): handle is BreadcrumbHandle {
  return typeof handle === 'object' && handle !== null && 'breadcrumb' in handle && typeof handle.breadcrumb === 'string';
}

/** The path to the current page, built from the `handle.breadcrumb` of every matched route. */
export function RouteBreadcrumb(): React.JSX.Element {
  const crumbs = useMatches().flatMap(({ id, pathname, handle }) =>
    hasBreadcrumb(handle) ? [{ id, pathname, label: handle.breadcrumb }] : []);

  return (
    <Breadcrumb.Root>
      <Breadcrumb.List>
        {crumbs.map((crumb, index) => (
          <Fragment key={crumb.id}>
            {index > 0 && <Breadcrumb.Separator />}
            <Breadcrumb.Item>
              {index === crumbs.length - 1
                ? <Breadcrumb.Page>{crumb.label}</Breadcrumb.Page>
                : <Breadcrumb.Link render={<Link to={crumb.pathname} />}>{crumb.label}</Breadcrumb.Link>}
            </Breadcrumb.Item>
          </Fragment>
        ))}
      </Breadcrumb.List>
    </Breadcrumb.Root>
  );
}
