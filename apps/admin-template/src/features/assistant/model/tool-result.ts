/** A link to an admin page. */
export type ResultLink = Readonly<{ label: string, to: string }>;

export type TableCell = Readonly<{ text: string, to?: string }>;

export type TableColumn = Readonly<{ label: string, align?: 'end' }>;

/**
 * What a lookup found, as typed data. The server fills it and the browser draws it; neither reads the other's code.
 * Every shape carries the links to the admin pages that show the same numbers.
 */
export type ToolResult =
  | Readonly<{
    type: 'figures'
    figures: readonly Readonly<{ label: string, value: string, to: string }>[]
  }>
  | Readonly<{
    type: 'records'
    title: string
    records: readonly Readonly<{ id: string, title: string, detail: string, to: string }>[]
    link: ResultLink
  }>
  | Readonly<{
    type: 'table'
    title: string
    columns: readonly TableColumn[]
    rows: readonly (readonly TableCell[])[]
    /** Of every match, not just the rows shown. */
    total: number
    link: ResultLink
  }>
  | Readonly<{
    type: 'chart'
    title: string
    /** Cents a month, by plan. */
    points: readonly Readonly<{ key: string, label: string, value: number }>[]
    /** Cents a month, as the billing page counts it. */
    total: number
    link: ResultLink
  }>;
