'use client';

import type * as React from 'react';
import type { TooltipContentProps, TooltipPayloadEntry } from 'recharts';

import { readChartField, resolveChartEntry, resolveChartLabel } from '../../lib/chart';
import { DescriptionList } from '../description-list';
import { Panel } from '../panel';
import { useChartConfig } from './ChartContext';
import { ChartMark } from './ChartMark';

type InjectedProps = Partial<Pick<TooltipContentProps, 'active' | 'payload' | 'label' | 'formatter' | 'labelFormatter'>>;

function formatValue(value: TooltipPayloadEntry['value']): React.ReactNode {
  if (typeof value === 'number') {
    return value.toLocaleString();
  }
  return Array.isArray(value) ? value.join(', ') : value;
}

function readColor(item: TooltipPayloadEntry): string | undefined {
  return item.color ?? item.fill ?? readChartField(item.payload, 'fill');
}

/**
 * The content of a Recharts `Tooltip`: a row per series with its mark, label and value. Pass it as
 * `<Tooltip content={<Chart.TooltipContent />} />`. The label and mark come from the `Chart.Root` config.
 * It honors the `formatter` and `labelFormatter` of the `Tooltip`.
 */
function TooltipContent({
  indicator = 'dot',
  hideLabel,
  hideIndicator,
  nameKey,
  labelKey,
  ...injected
}: TooltipContent.Props): React.JSX.Element | null {
  const config = useChartConfig('Chart.TooltipContent');
  // Recharts clones the element with these, over any prop of the same name.
  const { active, payload, label, formatter, labelFormatter } = injected as InjectedProps;
  if (active !== true || payload === undefined) {
    return null;
  }
  const items = payload.filter((item) => item.type !== 'none');
  if (items.length === 0) {
    return null;
  }

  const [first] = items;
  const labelSource = labelKey === undefined ? undefined : readChartField(first.payload, labelKey);
  const rawLabel = labelSource ?? label;
  const heading = labelFormatter === undefined ? rawLabel : labelFormatter(rawLabel, payload);
  const hasHeading = hideLabel !== true && heading !== undefined && heading !== '';

  return (
    <Panel.Root
      data-chart="tooltip"
      size="sm"
      tone="base"
      emphasis="surface-elevate"
      shadow="floating"
    >
      {hasHeading ? <div data-chart="tooltip-label">{heading}</div> : null}
      <DescriptionList.Root size="sm" data-chart="tooltip-items">
        {items.map((item, index) => {
          const entry = resolveChartEntry(config, item, nameKey);
          const itemLabel = resolveChartLabel(config, item, nameKey);
          const formatted = formatter?.(item.value, item.name, item, index, payload);
          const isCustom = Array.isArray(formatted);
          const key = `${String(item.graphicalItemId)}-${index}`;
          const value = isCustom ? formatted[0] : (formatted ?? formatValue(item.value));
          const name = isCustom ? formatted[1] : itemLabel;
          return (
            <DescriptionList.Item key={key} data-chart="tooltip-item" data-chart-indicator={indicator}>
              <DescriptionList.Label emphasis="muted" data-chart="tooltip-name">
                {hideIndicator === true
                  ? null
                  : <ChartMark color={readColor(item)} shape={indicator === 'dot' ? 'dot' : indicator} icon={entry?.icon} />}
                {name}
              </DescriptionList.Label>
              <DescriptionList.Value numeric data-chart="tooltip-value">{value}</DescriptionList.Value>
            </DescriptionList.Item>
          );
        })}
      </DescriptionList.Root>
    </Panel.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Chart.TooltipContent.Props`
namespace TooltipContent {
  export type Props = {
    /** The shape of each mark. Default `dot`. */
    indicator?: 'dot' | 'line' | 'dashed'
    /** Hides the heading, the label of the point under the cursor. */
    hideLabel?: boolean
    /** Hides the mark of each series. */
    hideIndicator?: boolean
    /**
     * A field of the data row that names the series, for a chart whose series share one `dataKey`, such as a pie.
     * Its value is the config key.
     */
    nameKey?: string
    /** A field of the data row that gives the heading, in place of the label of the axis. */
    labelKey?: string
  };
}

export { TooltipContent };
