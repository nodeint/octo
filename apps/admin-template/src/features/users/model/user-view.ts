const USER_VIEWS = ['table', 'grid'] as const;

/** How the list shows its rows: as a table or as cards. */
export type UsersView = (typeof USER_VIEWS)[number];

const DEFAULT_VIEW: UsersView = 'table';

export function isUsersView(value: unknown): value is UsersView {
  return USER_VIEWS.some((view) => view === value);
}

/** The view a URL asks for. A missing or unknown one is the table, on every viewport. */
export function parseUsersView(params: URLSearchParams): UsersView {
  const view = params.get('view');
  return isUsersView(view) ? view : DEFAULT_VIEW;
}

/** Puts `view` into `params`, leaving it out when it is the default. */
export function withUsersView(params: URLSearchParams, view: UsersView): URLSearchParams {
  if (view === DEFAULT_VIEW) {
    params.delete('view');
  } else {
    params.set('view', view);
  }
  return params;
}

/** Whether a navigation only changes the view: the rows are the same, so the loader has nothing to fetch. */
export function isViewNavigation(currentUrl: URL, nextUrl: URL): boolean {
  const isSameView = parseUsersView(currentUrl.searchParams) === parseUsersView(nextUrl.searchParams);
  if (currentUrl.pathname !== nextUrl.pathname || isSameView) {
    return false;
  }
  const rest = (url: URL): string => withUsersView(new URLSearchParams(url.searchParams), DEFAULT_VIEW).toString();
  return rest(currentUrl) === rest(nextUrl);
}
