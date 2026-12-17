const DETAIL_PATH = /^\/admin\/organizations\/[^/]+\/?$/u;

/** Whether a navigation only switches the tab of an organization detail page. No route has to load again for it. */
export function isOrganizationTabChange(currentUrl: URL, nextUrl: URL): boolean {
  if (currentUrl.pathname !== nextUrl.pathname || !DETAIL_PATH.test(nextUrl.pathname)) {
    return false;
  }
  const current = new URLSearchParams(currentUrl.search);
  const next = new URLSearchParams(nextUrl.search);
  const isSameTab = current.get('tab') === next.get('tab');
  current.delete('tab');
  next.delete('tab');
  return !isSameTab && current.toString() === next.toString();
}
