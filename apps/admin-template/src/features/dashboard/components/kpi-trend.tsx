import { Chart, type ChartConfig } from '@workspace/ds/chart';
import { Area, AreaChart, YAxis } from 'recharts';

import type { TrendPoint } from '../model/kpi';

const TREND_CONFIG = { value: { label: 'Trend', color: 'var(--chart-1)' } } satisfies ChartConfig;

const FILL_OPACITY = 0.15;
const MARGIN = { top: 2, right: 0, bottom: 2, left: 0 };

/** A small area of one KPI over the span. Decorative: hidden from assistive tech, no tooltip, no keyboard stop. */
export function KpiTrend({ trend }: { trend: readonly TrendPoint[] }): React.JSX.Element {
  return (
    <Chart.Root config={TREND_CONFIG} height="xs" aria-hidden="true">
      <AreaChart data={[...trend]} margin={MARGIN} accessibilityLayer={false}>
        <YAxis hide domain={['auto', 'auto']} />
        <Area
          dataKey="value"
          type="monotone"
          stroke="var(--color-value)"
          fill="var(--color-value)"
          fillOpacity={FILL_OPACITY}
          strokeWidth={2}
          dot={false}
          activeDot={false}
        />
      </AreaChart>
    </Chart.Root>
  );
}
