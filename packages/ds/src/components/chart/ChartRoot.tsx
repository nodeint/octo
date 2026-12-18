'use client';

import * as React from 'react';
import { RechartsThemeProvider, ResponsiveContainer } from 'recharts';

import type { ChartConfig } from '../../lib/chart';
import { ChartContext } from './ChartContext';
import { chartTheme } from './chartTheme';

type ChartHeight = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/** Each series with a `color` becomes the custom property `--color-<key>` on the root. */
function toColorProperties(config: ChartConfig): React.CSSProperties {
  const properties: Record<string, string> = {};
  for (const [key, entry] of Object.entries(config)) {
    if (entry.color !== undefined) {
      properties[`--color-${key}`] = entry.color;
    }
  }
  return properties;
}

/**
 * Sizes one Recharts chart, themes it with the design system tokens, and gives `Chart.TooltipContent` and
 * `Chart.LegendContent` the `config`. The chart is full width at a 16:9 ratio, or at a fixed `height`.
 */
function Root({ config, height, children, style, ref, ...props }: Root.Props): React.JSX.Element {
  const colorProperties = React.useMemo(() => toColorProperties(config), [config]);
  return (
    <div
      ref={ref}
      data-chart="root"
      data-chart-height={height}
      style={{ ...colorProperties, ...style }}
      {...props}
    >
      <ChartContext.Provider value={config}>
        <RechartsThemeProvider value={chartTheme}>
          <ResponsiveContainer width="100%" height="100%">
            {children}
          </ResponsiveContainer>
        </RechartsThemeProvider>
      </ChartContext.Provider>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Chart.Root.Props`
namespace Root {
  export type Height = ChartHeight;
  export type Props = Omit<React.ComponentProps<'div'>, 'children'> & {
    /**
     * The label, icon and color of each series, by key. A series with a `color` is read as `var(--color-<key>)`, so
     * a key must be valid in a CSS custom property name.
     */
    config: ChartConfig
    /**
     * A step of the `--surface-h-*` scale. Omitted, the chart is full width at a 16:9 ratio. Either way the space is
     * reserved before the chart draws. To fill a parent instead, pass
     * `style={{ height: '100%', aspectRatio: 'auto' }}`: the parent then needs a definite height, and the space is
     * not reserved otherwise.
     */
    height?: ChartHeight
    /** One Recharts chart: `BarChart`, `LineChart`, `AreaChart`, `PieChart` and so on. */
    children: React.ReactElement
  };
}

export { Root };
