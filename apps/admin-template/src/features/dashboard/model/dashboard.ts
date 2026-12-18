import type { InvoiceRow } from '../../billing/model/invoice-query';
import type { ActivityItem } from './activity';
import type { Attention } from './attention';
import type { Growth } from './growth';
import type { KpiSet } from './kpi';
import type { PlanMix } from './plan-mix';
import type { DashboardRange } from './range';
import type { SeriesRow } from './series';
import type { TopOrganization } from './top-organizations';

/** What one response of the Overview loader carries. */
export type OverviewData = Readonly<{
  /** The span the data describes. Cards label themselves from it, so a label never runs ahead of its data. */
  range: DashboardRange
  /** When the response was made, as an ISO time. */
  generatedAt: string
  kpis: KpiSet
  /** Both metrics of every day of the span and the span before it, so the metric switch loads nothing. */
  series: readonly SeriesRow[]
  growth: Growth
  /** The plan mix right now; it ignores the range. */
  planMix: PlanMix
}>;

/** What one response of the Operations loader carries: the state at `generatedAt`, whatever the range. */
export type OperationsData = Readonly<{
  /** When the response was made, as an ISO time. */
  generatedAt: string
  attention: Attention
  activity: readonly ActivityItem[]
  topOrganizations: readonly TopOrganization[]
  invoices: readonly InvoiceRow[]
}>;
