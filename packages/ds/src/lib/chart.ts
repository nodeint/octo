import type * as React from 'react';

type ChartConfigEntry = {
  /** The name of the series in the tooltip and the legend. */
  label?: React.ReactNode
  /** Replaces the color mark in the legend. */
  icon?: React.ComponentType
  /** Any CSS color, normally `var(--chart-1)`. A chart reads it as `var(--color-<key>)`. */
  color?: string
};

/** The label, icon and color of each series, by key. */
type ChartConfig = Record<string, ChartConfigEntry>;

/** The fields of a Recharts tooltip or legend item that name a series. */
type ChartItem = {
  dataKey?: unknown
  name?: unknown
  /** The data row of a tooltip item. A legend item holds the series instead, so it is only read for `nameKey`. */
  payload?: unknown
};

function readChartField(source: unknown, field: string): string | undefined {
  if (typeof source !== 'object' || source === null) {
    return undefined;
  }
  const value: unknown = Reflect.get(source, field);
  return typeof value === 'string' ? value : undefined;
}

/**
 * The config key of an item: the `nameKey` field of its data row when set (a pie shares one `dataKey` across its
 * sectors), else its string `dataKey`, else its string `name`. `undefined` when none names a series.
 */
function resolveChartKey(item: ChartItem, nameKey?: string): string | undefined {
  if (nameKey !== undefined) {
    return readChartField(item.payload, nameKey);
  }
  if (typeof item.dataKey === 'string') {
    return item.dataKey;
  }
  return typeof item.name === 'string' ? item.name : undefined;
}

/** The config entry of an item, `undefined` when it has no key or the config has no entry for it. */
function resolveChartEntry(config: ChartConfig, item: ChartItem, nameKey?: string): ChartConfigEntry | undefined {
  const key = resolveChartKey(item, nameKey);
  return key === undefined ? undefined : config[key];
}

/** The label of an item: the config label, then the Recharts name, then the key. */
function resolveChartLabel(config: ChartConfig, item: ChartItem, nameKey?: string): React.ReactNode {
  const entryLabel = resolveChartEntry(config, item, nameKey)?.label;
  if (entryLabel !== undefined) {
    return entryLabel;
  }
  if (typeof item.name === 'string' || typeof item.name === 'number') {
    return item.name;
  }
  return resolveChartKey(item, nameKey);
}

export {
  type ChartConfig,
  readChartField,
  resolveChartEntry,
  resolveChartKey,
  resolveChartLabel,
};
