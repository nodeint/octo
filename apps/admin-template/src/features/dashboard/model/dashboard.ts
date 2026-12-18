import type { KpiSet } from './kpi';
import type { DashboardRange } from './range';

/** What one response of the dashboard loader carries. */
export type DashboardData = Readonly<{
  /** The span the data describes. Cards label themselves from it, so a label never runs ahead of its data. */
  range: DashboardRange
  /** When the response was made, as an ISO time. */
  generatedAt: string
  kpis: KpiSet
}>;
