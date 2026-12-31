import type { RechartsTheme } from 'recharts';

const PALETTE_STEPS = ['1', '2', '3', '4', '5'];

/**
 * Token references only, so light, dark and appearance changes are resolved by CSS and the object never changes.
 * `axis.stroke` also paints the tick labels, so it is a muted text role.
 * `graphicalItems` only keeps a series without a color from rendering black: Recharts hands it out by sorted data
 * key, so the documented usage sets a color on every series.
 */
const chartTheme = {
  typography: {
    fontSize: 'var(--role-body-sm-size)',
  },
  axis: {
    stroke: 'var(--base-fg-muted)',
  },
  grid: {
    stroke: 'var(--base-border-separator)',
  },
  reference: {
    stroke: 'var(--base-border)',
  },
  cursor: {
    stroke: 'var(--base-border)',
    fill: 'var(--base-subtle-bg)',
    fillOpacity: 0.6,
  },
  barBackground: {
    fill: 'var(--base-subtle-bg)',
  },
  graphicalItems: PALETTE_STEPS.map((step) => ({
    fill: `var(--chart-${step})`,
    stroke: `var(--chart-${step})`,
  })),
} satisfies RechartsTheme;

export { chartTheme };
