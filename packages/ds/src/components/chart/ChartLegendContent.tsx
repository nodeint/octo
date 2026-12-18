'use client';

import type * as React from 'react';
import type { LegendPayload } from 'recharts';

import { resolveChartEntry, resolveChartLabel } from '../../lib/chart';
import { useChartConfig } from './ChartContext';
import { ChartMark } from './ChartMark';

type InjectedProps = { payload?: readonly LegendPayload[] };

/**
 * The content of a Recharts `Legend`: a row of series, each with its mark and label. Pass it as
 * `<Legend content={<Chart.LegendContent />} />`. The label and icon come from the `Chart.Root` config.
 */
function LegendContent({ nameKey, hideIcon, ...injected }: LegendContent.Props): React.JSX.Element | null {
  const config = useChartConfig('Chart.LegendContent');
  // Recharts clones the element with this, over any prop of the same name.
  const { payload } = injected as InjectedProps;
  const items = payload?.filter((item) => item.type !== 'none') ?? [];
  if (items.length === 0) {
    return null;
  }
  return (
    <div data-chart="legend">
      {items.map((item, index) => {
        const entry = resolveChartEntry(config, item, nameKey);
        const label = resolveChartLabel(config, { ...item, name: item.value }, nameKey);
        return (
          <div key={`${item.value ?? ''}-${index}`} data-chart="legend-item">
            {hideIcon === true ? null : <ChartMark color={item.color} icon={entry?.icon} />}
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Chart.LegendContent.Props`
namespace LegendContent {
  export type Props = {
    /**
     * A field of the data row that names the series, for a chart whose series share one `dataKey`, such as a pie.
     * Its value is the config key.
     */
    nameKey?: string
    /** Hides the mark of each series. */
    hideIcon?: boolean
  };
}

export { LegendContent };
