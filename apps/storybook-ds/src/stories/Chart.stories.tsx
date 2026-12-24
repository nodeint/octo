import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chart, type ChartConfig } from '@workspace/ds/chart';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
} from 'recharts';
import { expect, userEvent, waitFor } from 'storybook/test';

import { browserCdp } from '../support/browser-media';
import { ArrowIcon, StarIcon } from '../support/icons';
import { browserPointer } from '../support/pointer';

/*
 * Deviations from https://ui.shadcn.com/docs/components/base/chart:
 * - The series are Recharts primitives imported from `recharts`, as `Chart.Root` children (rule 10 allows this).
 * - A color is a design system token (`var(--chart-1)`); there is no per-mode `theme` map in the config.
 * - Every story but `ReducedMotion` sets `isAnimationActive={false}`, so the screenshots are stable.
 */

const HEIGHTS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const;
const PALETTE_STEPS = ['1', '2', '3', '4', '5'];
const INDICATORS = ['dot', 'line', 'dashed'] as const;

const MONTHS = [
  { month: 'Jan', desktop: 186, mobile: 80 },
  { month: 'Feb', desktop: 305, mobile: 200 },
  { month: 'Mar', desktop: 237, mobile: 120 },
  { month: 'Apr', desktop: 73, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'Jun', desktop: 214, mobile: 140 },
];

const BROWSERS = [
  { browser: 'chrome', visitors: 275, fill: 'var(--color-chrome)' },
  { browser: 'safari', visitors: 200, fill: 'var(--color-safari)' },
  { browser: 'firefox', visitors: 187, fill: 'var(--color-firefox)' },
  { browser: 'edge', visitors: 173, fill: 'var(--color-edge)' },
  { browser: 'other', visitors: 90, fill: 'var(--color-other)' },
];

const TRAFFIC = {
  desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  mobile: { label: 'Mobile', color: 'var(--chart-2)' },
} satisfies ChartConfig;

const BROWSER_CONFIG = {
  visitors: { label: 'Visitors' },
  chrome: { label: 'Chrome', color: 'var(--chart-1)' },
  safari: { label: 'Safari', color: 'var(--chart-2)' },
  firefox: { label: 'Firefox', color: 'var(--chart-3)' },
  edge: { label: 'Edge', color: 'var(--chart-4)' },
  other: { label: 'Other', color: 'var(--chart-5)' },
} satisfies ChartConfig;

const ICON_CONFIG = {
  desktop: { label: 'Desktop', color: 'var(--chart-1)', icon: ArrowIcon },
  mobile: { label: 'Mobile', color: 'var(--chart-2)', icon: StarIcon },
} satisfies ChartConfig;

function BarsChart(
  { animate = false, themed = false, children }: { animate?: boolean; themed?: boolean; children?: React.ReactNode },
): React.JSX.Element {
  return (
    <BarChart data={MONTHS}>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="month" tickLine={false} axisLine={false} />
      {children}
      <Bar dataKey="desktop" fill={themed ? undefined : 'var(--color-desktop)'} radius={4} isAnimationActive={animate ? 'auto' : false} />
      <Bar dataKey="mobile" fill={themed ? undefined : 'var(--color-mobile)'} radius={4} isAnimationActive={animate ? 'auto' : false} />
    </BarChart>
  );
}

const meta = {
  title: 'Components/Chart',
  component: Chart.Root,
  tags: ['autodocs'],
  args: { config: TRAFFIC, children: <BarsChart /> },
  argTypes: {
    config: { control: false, description: 'The label, icon and color of each series, by key.' },
    height: {
      control: 'inline-radio',
      options: [undefined, ...HEIGHTS],
      description: 'A step of the surface height scale. Omitted, the chart is full width at a 16:9 ratio.',
    },
    children: { control: false, description: 'One Recharts chart.' },
  },
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'A themed wrapper around one Recharts chart. Compose bars, lines, areas or sectors from `recharts` inside '
          + '`Chart.Root`, set a `color` for every series in its `config` and read it as `var(--color-<key>)`. '
          + '`Chart.TooltipContent` and `Chart.LegendContent` show the config labels and marks. '
          + 'Grid, axes and cursor take their colors from the design system. '
          + 'Use at most five series: `--chart-1` to `--chart-5` are the whole palette, in order; group the rest as '
          + '"Other". Color alone does not identify a series for every reader: label series directly where there is '
          + 'room, and put a table beside a chart that carries essential data.',
      },
    },
  },
} satisfies Meta<typeof Chart.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A bar chart that fills its container. Use the controls to give it a fixed height.' } } },
  render: (args) => (
    <Chart.Root {...args}>
      <BarsChart>
        <Tooltip content={<Chart.TooltipContent />} isAnimationActive={false} />
        <Legend content={<Chart.LegendContent />} />
      </BarsChart>
    </Chart.Root>
  ),
};

export const Heights: Story = {
  parameters: { docs: { description: { story: 'The default 16:9 ratio, then every fixed height, each in a parent sized by its content.' } } },
  render: () => (
    <Stack gap="lg">
      <Stack gap="xs">
        <Text variant="caption">ratio (default)</Text>
        <Chart.Root config={TRAFFIC}><BarsChart /></Chart.Root>
      </Stack>
      {HEIGHTS.map((height) => (
        <Stack key={height} gap="xs">
          <Text variant="caption">{height}</Text>
          <Chart.Root config={TRAFFIC} height={height}><BarsChart /></Chart.Root>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Bars: Story = {
  parameters: { docs: { description: { story: 'Two bar series, each painted with its config color.' } } },
  render: () => <Chart.Root config={TRAFFIC} height="md"><BarsChart /></Chart.Root>,
};

export const Lines: Story = {
  parameters: { docs: { description: { story: 'Two line series; the line takes `stroke` where a bar takes `fill`.' } } },
  render: () => (
    <Chart.Root config={TRAFFIC} height="md">
      <LineChart data={MONTHS}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <Line dataKey="desktop" stroke="var(--color-desktop)" strokeWidth={2} dot={false} isAnimationActive={false} />
        <Line dataKey="mobile" stroke="var(--color-mobile)" strokeWidth={2} dot={false} isAnimationActive={false} />
      </LineChart>
    </Chart.Root>
  ),
};

export const Areas: Story = {
  parameters: { docs: { description: { story: 'Two stacked area series; set `fillOpacity` to let the grid show through.' } } },
  render: () => (
    <Chart.Root config={TRAFFIC} height="md">
      <AreaChart data={MONTHS}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <Area
          dataKey="mobile"
          stackId="traffic"
          fill="var(--color-mobile)"
          fillOpacity={0.4}
          stroke="var(--color-mobile)"
          isAnimationActive={false}
        />
        <Area
          dataKey="desktop"
          stackId="traffic"
          fill="var(--color-desktop)"
          fillOpacity={0.4}
          stroke="var(--color-desktop)"
          isAnimationActive={false}
        />
      </AreaChart>
    </Chart.Root>
  ),
};

export const Sectors: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A pie shares one `dataKey` across its sectors, so `nameKey` tells the tooltip and legend which field of the row is the config key.',
      },
    },
  },
  render: () => (
    <Chart.Root config={BROWSER_CONFIG} height="lg">
      <PieChart>
        <Tooltip content={<Chart.TooltipContent nameKey="browser" hideLabel />} defaultIndex={1} isAnimationActive={false} />
        <Pie data={BROWSERS} dataKey="visitors" nameKey="browser" innerRadius="50%" isAnimationActive={false} />
        <Legend content={<Chart.LegendContent nameKey="browser" />} />
      </PieChart>
    </Chart.Root>
  ),
};

export const Palette: Story = {
  parameters: { docs: { description: { story: 'The five palette tokens in the order a chart uses them.' } } },
  render: () => (
    <div style={{ display: 'flex', gap: '1rem' }}>
      {PALETTE_STEPS.map((step) => (
        <Stack key={step} gap="xs" align="center">
          <div
            style={{ width: '3rem', height: '3rem', borderRadius: '0.5rem', background: `var(--chart-${step})` }}
          />
          <Text variant="caption">{`--chart-${step}`}</Text>
        </Stack>
      ))}
    </div>
  ),
};

export const Indicators: Story = {
  parameters: { docs: { description: { story: 'The tooltip mark as a `dot`, a `line` or a `dashed` line, each held open on the third month.' } } },
  render: () => (
    <Stack gap="lg">
      {INDICATORS.map((indicator) => (
        <Stack key={indicator} gap="xs">
          <Text variant="caption">{indicator}</Text>
          <Chart.Root config={TRAFFIC} height="md">
            <BarsChart>
              <Tooltip
                content={<Chart.TooltipContent indicator={indicator} />}
                defaultIndex={2}
                isAnimationActive={false}
              />
            </BarsChart>
          </Chart.Root>
        </Stack>
      ))}
    </Stack>
  ),
};

export const TooltipOptions: Story = {
  parameters: {
    docs: {
      description: {
        story: 'The tooltip with its heading hidden, with its marks hidden, and with a `formatter` that adds a unit.',
      },
    },
  },
  render: () => (
    <Stack gap="lg">
      <Stack gap="xs">
        <Text variant="caption">hideLabel</Text>
        <Chart.Root config={TRAFFIC} height="md">
          <BarsChart>
            <Tooltip content={<Chart.TooltipContent hideLabel />} defaultIndex={2} isAnimationActive={false} />
          </BarsChart>
        </Chart.Root>
      </Stack>
      <Stack gap="xs">
        <Text variant="caption">hideIndicator</Text>
        <Chart.Root config={TRAFFIC} height="md">
          <BarsChart>
            <Tooltip content={<Chart.TooltipContent hideIndicator />} defaultIndex={2} isAnimationActive={false} />
          </BarsChart>
        </Chart.Root>
      </Stack>
      <Stack gap="xs">
        <Text variant="caption">formatter</Text>
        <Chart.Root config={TRAFFIC} height="md">
          <BarsChart>
            <Tooltip
              content={<Chart.TooltipContent />}
              formatter={(value) => `${String(value)} visits`}
              defaultIndex={2}
              isAnimationActive={false}
            />
          </BarsChart>
        </Chart.Root>
      </Stack>
    </Stack>
  ),
};

export const Legends: Story = {
  parameters: { docs: { description: { story: 'The legend with color marks, with config icons in their place, and with its marks hidden.' } } },
  render: () => (
    <Stack gap="lg">
      <Stack gap="xs">
        <Text variant="caption">color marks</Text>
        <Chart.Root config={TRAFFIC} height="sm">
          <BarsChart><Legend content={<Chart.LegendContent />} /></BarsChart>
        </Chart.Root>
      </Stack>
      <Stack gap="xs">
        <Text variant="caption">config icons</Text>
        <Chart.Root config={ICON_CONFIG} height="sm">
          <BarsChart><Legend content={<Chart.LegendContent />} /></BarsChart>
        </Chart.Root>
      </Stack>
      <Stack gap="xs">
        <Text variant="caption">hideIcon</Text>
        <Chart.Root config={TRAFFIC} height="sm">
          <BarsChart><Legend content={<Chart.LegendContent hideIcon />} /></BarsChart>
        </Chart.Root>
      </Stack>
    </Stack>
  ),
};

export const MissingConfig: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A series with no config entry and no `fill` still shows: its label is the `dataKey`, and bars, tooltip and legend take the fallback palette of the theme.',
      },
    },
  },
  render: () => (
    <Chart.Root config={{}} height="md">
      <BarsChart themed>
        <Tooltip content={<Chart.TooltipContent />} defaultIndex={2} isAnimationActive={false} />
        <Legend content={<Chart.LegendContent />} />
      </BarsChart>
    </Chart.Root>
  ),
};

function firstElement<T extends Element>(root: ParentNode, selector: string): T {
  const element = root.querySelector<T>(selector);
  if (element === null) throw new Error(`No element matches ${selector}`);
  return element;
}

/** The color a token resolves to where the story renders, as the browser reports a computed color. */
function resolveColor(doc: Document, token: string): string {
  const probe = doc.createElement('span');
  probe.style.color = `var(${token})`;
  doc.body.append(probe);
  const { color } = getComputedStyle(probe);
  probe.remove();
  return color;
}

export const PaletteIgnoresPrimary: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: '`--chart-1` keeps its value when the primary hue changes.' } } },
  render: () => <Chart.Root config={TRAFFIC} height="xs"><BarsChart /></Chart.Root>,
  play: async ({ canvasElement }) => {
    const root = canvasElement.ownerDocument.documentElement;
    const before = getComputedStyle(root).getPropertyValue('--chart-1');
    const previous = root.dataset.appearancePrimary;
    root.dataset.appearancePrimary = 'orange';
    try {
      await expect(getComputedStyle(root).getPropertyValue('--chart-1')).toBe(before);
    } finally {
      if (previous === undefined) delete root.dataset.appearancePrimary;
      else root.dataset.appearancePrimary = previous;
    }
  },
};

export const AxisTokens: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The tick labels are painted with the muted text token, with no per-chart styling.' } } },
  render: () => <Chart.Root config={TRAFFIC} height="md"><BarsChart /></Chart.Root>,
  play: async ({ canvasElement }) => {
    const doc = canvasElement.ownerDocument;
    await waitFor(() => { firstElement(canvasElement, '.recharts-cartesian-axis-tick-value'); });
    const tick = firstElement<SVGTextElement>(canvasElement, '.recharts-cartesian-axis-tick-value');
    await expect(getComputedStyle(tick).fill).toBe(resolveColor(doc, '--base-fg-muted'));
  },
};

export const ReservedHeight: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'Each fixed height is the matching surface step, in a parent sized by its content, and `full` is not accepted.' } },
  },
  render: () => (
    <Stack gap="md">
      {HEIGHTS.map((height) => (
        <Chart.Root key={height} config={TRAFFIC} height={height} data-testid={height}><BarsChart /></Chart.Root>
      ))}
    </Stack>
  ),
  play: async ({ canvasElement, canvas }) => {
    const doc = canvasElement.ownerDocument;
    for (const height of HEIGHTS) {
      const probe = doc.createElement('div');
      probe.style.height = `var(--surface-h-${height})`;
      doc.body.append(probe);
      const expected = probe.getBoundingClientRect().height;
      probe.remove();
      await expect(canvas.getByTestId(height).getBoundingClientRect().height).toBe(expected);
    }
    const { renderToString } = await import('react-dom/server');
    // @ts-expect-error -- `full` cannot reserve space, so it is not a Chart.Root height
    const rejected: Chart.Root.Height = 'full';
    await expect(rejected).toBe('full');
    const html = renderToString(<Chart.Root config={TRAFFIC} height="md"><BarsChart /></Chart.Root>);
    await expect(html).toContain('data-chart="root"');
    await expect(html).toContain('data-chart-height="md"');
  },
};

export const KeyboardAccess: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'Tabbing to the chart shows a focus ring, and the arrow keys move the tooltip from one point to the next. The check runs only under Vitest, which has a real keyboard.',
      },
    },
  },
  render: () => (
    <Chart.Root config={TRAFFIC} height="md">
      <BarsChart><Tooltip content={<Chart.TooltipContent />} isAnimationActive={false} /></BarsChart>
    </Chart.Root>
  ),
  play: async ({ canvasElement }) => {
    const keyboard = await browserPointer();
    if (keyboard === undefined) return;
    await waitFor(() => { firstElement(canvasElement, 'svg[tabindex]'); });
    const surface = firstElement<SVGSVGElement>(canvasElement, 'svg[tabindex]');
    await keyboard.tab();
    await expect(surface.matches(':focus-visible')).toBe(true);
    await expect(getComputedStyle(surface).boxShadow).not.toBe('none');
    await expect(getComputedStyle(surface).outlineStyle).toBe('solid');
    await expect(getComputedStyle(surface).outlineWidth).toBe('1px');
    const heading = (): string | undefined => canvasElement
      .querySelector("[data-chart='tooltip-label']")?.textContent ?? undefined;
    await keyboard.keyboard('{ArrowRight}');
    await waitFor(() => { firstElement(canvasElement, "[data-chart='tooltip']"); });
    const first = heading();
    await keyboard.keyboard('{ArrowRight}');
    await waitFor(async () => { await expect(heading()).not.toBe(first); });
    const second = heading();
    await keyboard.keyboard('{ArrowLeft}');
    await waitFor(async () => { await expect(heading()).toBe(first); });
    await expect(second).toBeDefined();
  },
};

/** Draws the chart again each time its button is pressed, with the default animation. */
function Redraw(): React.JSX.Element {
  const [draws, setDraws] = React.useState(0);
  return (
    <Stack gap="xs">
      <button type="button" onClick={() => { setDraws((count) => count + 1); }}>Draw chart</button>
      {draws === 0
        ? null
        : (
            <Chart.Root key={draws} config={TRAFFIC} height="md">
              <BarsChart animate />
            </Chart.Root>
          )}
    </Stack>
  );
}

const ANIMATION_SETTLE_MS = 2000;
const PIXEL_TOLERANCE = 0.5;

/** The height of the first bar in the first frame it exists, and once its animation is over. */
async function measureFirstBar(canvasElement: HTMLElement): Promise<{ first: number; last: number }> {
  const selector = '.recharts-bar-rectangle path';
  const first = await new Promise<number>((resolve) => {
    const poll = (): void => {
      const bar = canvasElement.querySelector(selector);
      if (bar === null) requestAnimationFrame(poll);
      else resolve(bar.getBoundingClientRect().height);
    };
    poll();
  });
  await new Promise((resolve) => { setTimeout(resolve, ANIMATION_SETTLE_MS); });
  return { first, last: firstElement(canvasElement, selector).getBoundingClientRect().height };
}

export const ReducedMotion: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'With `prefers-reduced-motion: reduce`, a bar is at its final height in the first frame it is drawn; without it, the bar grows. The check runs only under Vitest, which emulates the media feature.',
      },
    },
  },
  render: () => <Redraw />,
  play: async ({ canvasElement, canvas }) => {
    const cdp = await browserCdp();
    if (cdp === undefined) return;
    const emulate = (isReduced: boolean): Promise<unknown> => cdp().send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: isReduced ? 'reduce' : 'no-preference' }],
    });
    try {
      await emulate(false);
      await userEvent.click(canvas.getByRole('button', { name: 'Draw chart' }));
      const animated = await measureFirstBar(canvasElement);
      // The check can fail: without the media feature the first frame is shorter than the final bar.
      await expect(animated.first).toBeLessThan(animated.last - PIXEL_TOLERANCE);

      await emulate(true);
      await userEvent.click(canvas.getByRole('button', { name: 'Draw chart' }));
      const reduced = await measureFirstBar(canvasElement);
      await expect(Math.abs(reduced.first - reduced.last)).toBeLessThan(PIXEL_TOLERANCE);
    } finally {
      await cdp().send('Emulation.setEmulatedMedia', { features: [] });
    }
  },
};
