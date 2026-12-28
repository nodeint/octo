# Chart

`Chart` sizes and themes one Recharts chart and gives its tooltip and legend the labels of each series.

Source: `ChartRoot.tsx`, `ChartTooltipContent.tsx`, and `ChartLegendContent.tsx` in
`packages/ds/src/components/chart/`.

## Role

- Use `Chart` for a bar, line, area, or pie chart.
- Compose the series and axes from `recharts`. This is the one exception to building only from `@workspace/ds`.
- Use [`DescriptionList`](description-list.md) for a few figures that need no plot.

## Markup

`Chart` is a compound component with three parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `<div>` | Holds a Recharts `ResponsiveContainer` around the chart |
| `TooltipContent` | [`Panel.Root`](panel.md) | A [`DescriptionList`](description-list.md) with a row per series |
| `LegendContent` | `<div>` | A wrapping row of series |

- `Root` has `data-chart="root"`, and `data-chart-height` when `height` is set.
- The tooltip parts have `data-chart` set to `tooltip`, `tooltip-label`, `tooltip-items`, `tooltip-item`,
  `tooltip-name`, or `tooltip-value`. A `tooltip-item` has `data-chart-indicator`.
- The legend parts have `data-chart` set to `legend` or `legend-item`.
- A mark has `data-chart="mark"` and `data-chart-mark-shape`. A config `icon` replaces it, in `data-chart="icon"`.
- `TooltipContent` and `LegendContent` throw outside `Root`.
- A series with a `color` in the config becomes `--color-<key>` on the root. Set that color on the series.
- Use at most five series, with `var(--chart-1)` to `var(--chart-5)` in order, and group the rest as "Other".
- Color alone does not identify a series for every reader. Label series directly, or put a table beside a chart
  that carries essential data.

## Examples

Two bar series with a tooltip and a legend:

```tsx
import { Chart, type ChartConfig } from '@workspace/ds/chart';
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis } from 'recharts';

const config = {
  desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  mobile: { label: 'Mobile', color: 'var(--chart-2)' },
} satisfies ChartConfig;

<Chart.Root config={config} height="md">
  <BarChart data={months}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="month" tickLine={false} axisLine={false} />
    <Tooltip content={<Chart.TooltipContent />} />
    <Legend content={<Chart.LegendContent />} />
    <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
    <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
  </BarChart>
</Chart.Root>
```

A pie, whose sectors share one `dataKey`. Each row sets `fill`, and `nameKey` names the field that holds the config
key:

```tsx
<Chart.Root config={browsers} height="lg">
  <PieChart>
    <Tooltip content={<Chart.TooltipContent nameKey="browser" hideLabel />} />
    <Pie data={rows} dataKey="visitors" nameKey="browser" innerRadius="50%" />
    <Legend content={<Chart.LegendContent nameKey="browser" />} />
  </PieChart>
</Chart.Root>
```

## API reference

### Chart.Root

`Chart.Root.Props` is the `div` props without `children`, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `config` | `ChartConfig` | required | `label`, `icon`, and `color` by series key |
| `height` | `xs`, `sm`, `md`, `lg`, `xl`, `2xl` | unset | Unset, full width at a 16:9 ratio |
| `children` | One Recharts chart element | required | Such as `BarChart` or `PieChart` |

A config key must be valid in a CSS custom property name.
To fill a parent of definite height, pass `style={{ height: '100%', aspectRatio: 'auto' }}`.
The height type is exported as `Chart.Root.Height`.

### Chart.TooltipContent

Pass it as the `content` of a Recharts `Tooltip`. It uses the `formatter` and `labelFormatter` of the `Tooltip`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `indicator` | `dot`, `line`, `dashed` | `dot` | The shape of each mark |
| `hideLabel` | `boolean` | unset | Hides the heading |
| `hideIndicator` | `boolean` | unset | Hides each mark |
| `nameKey` | `string` | unset | The data row field that holds the config key |
| `labelKey` | `string` | unset | The data row field that gives the heading |

### Chart.LegendContent

Pass it as the `content` of a Recharts `Legend`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `nameKey` | `string` | unset | The data row field that holds the config key |
| `hideIcon` | `boolean` | unset | Hides each mark |
