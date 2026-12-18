/** `?demo=error` makes a dashboard page fail, so the error state can be seen. */
export function shouldDemoError(searchParams: URLSearchParams): boolean {
  return searchParams.get('demo') === 'error';
}
