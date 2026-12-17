type SortDirection = 'asc' | 'desc';

export type Sort<Field extends string> = Readonly<{ field: Field, direction: SortDirection }>;

export type Paging = Readonly<{
  /** 1-based. */
  page: number
  pageSize: number
}>;

export type ListPage<Row> = Readonly<{
  rows: readonly Row[]
  /** Rows matching the filters, across all pages. */
  total: number
  /** The page actually shown: the requested page, clamped into range. */
  page: number
  pageCount: number
}>;

const SMALL_PAGE_SIZE = 10;
const MEDIUM_PAGE_SIZE = 25;
const LARGE_PAGE_SIZE = 50;

export const PAGE_SIZE_OPTIONS = [SMALL_PAGE_SIZE, MEDIUM_PAGE_SIZE, LARGE_PAGE_SIZE] as const;

const [DEFAULT_PAGE_SIZE] = PAGE_SIZE_OPTIONS;

function isPageSize(value: number): value is (typeof PAGE_SIZE_OPTIONS)[number] {
  return PAGE_SIZE_OPTIONS.some((option) => option === value);
}

/** Reads `sort` as `field` (ascending) or `-field` (descending); anything else is the default sort. */
export function parseSort<Field extends string>(
  value: string | null,
  fields: readonly Field[],
  defaultSort: Sort<Field>,
): Sort<Field> {
  if (value === null) {
    return defaultSort;
  }
  const direction: SortDirection = value.startsWith('-') ? 'desc' : 'asc';
  const name = value.replace(/^-/u, '');
  const field = fields.find((candidate) => candidate === name);
  return field === undefined ? defaultSort : { field, direction };
}

function parsePositiveInteger(value: string | null, fallback: number): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

/** Reads `page` and `pageSize`. A page size outside {@link PAGE_SIZE_OPTIONS} is the default. */
export function parsePaging(params: URLSearchParams): Paging {
  const pageSize = parsePositiveInteger(params.get('pageSize'), DEFAULT_PAGE_SIZE);
  return {
    page: parsePositiveInteger(params.get('page'), 1),
    pageSize: isPageSize(pageSize) ? pageSize : DEFAULT_PAGE_SIZE,
  };
}

/** The inverse of {@link parseSort} and {@link parsePaging}: values equal to the default are left out. */
export function serializePaging<Field extends string>(
  query: Paging & Readonly<{ sort: Sort<Field> }>,
  defaultSort: Sort<Field>,
): URLSearchParams {
  const params = new URLSearchParams();
  if (query.sort.field !== defaultSort.field || query.sort.direction !== defaultSort.direction) {
    params.set('sort', `${query.sort.direction === 'desc' ? '-' : ''}${query.sort.field}`);
  }
  if (query.page !== 1) {
    params.set('page', String(query.page));
  }
  if (query.pageSize !== DEFAULT_PAGE_SIZE) {
    params.set('pageSize', String(query.pageSize));
  }
  return params;
}

/** Slices `rows` for one page. A page past the end shows the last page. */
export function paginate<Row>(rows: readonly Row[], page: number, pageSize: number): ListPage<Row> {
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const shown = Math.min(page, pageCount);
  const start = (shown - 1) * pageSize;
  return { rows: rows.slice(start, start + pageSize), total: rows.length, page: shown, pageCount };
}
