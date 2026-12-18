import { Chart, type ChartConfig } from '@workspace/ds/chart';
import { Area, AreaChart, YAxis } from 'recharts';

import type { TrendPoint } from '../model/kpi';

const TREND_CONFIG = { value: { label: 'Trend', color: 'var(--chart-1)' } } satisfies ChartConfig;

const FILL_OPACITY = 0.15;
/** No bottom margin: the area ends on the card's bottom edge. The top keeps room for the stroke at the peak. */
const MARGIN = { top: 2, right: 0, bottom: 0, left: 0 };

/**
 * A small area of one KPI over the span, drawn from zero so a one-unit change is not stretched to the full height.
 * The curve is monotone, so it softens the corners without overshooting a reading.
 * Decorative: hidden from assistive tech, no tooltip, no keyboard stop. */
export function KpiTrend({ trend }: { trend: readonly TrendPoint[] }): React.JSX.Element {
  return (
    <Chart.Root config={TREND_CONFIG} height="xs" aria-hidden="true">
      <AreaChart data={[...trend]} margin={MARGIN} accessibilityLayer={false}>
        <YAxis hide domain={[0, 'auto']} />
        <Area
          dataKey="value"
          type="monotone"
          stroke="var(--color-value)"
          fill="var(--color-value)"
          fillOpacity={FILL_OPACITY}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          dot={false}
          activeDot={false}
        />
      </AreaChart>
    </Chart.Root>
  );
}
