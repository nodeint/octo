import { describe, expect, test } from 'vitest';

import { type ChartConfig, resolveChartEntry, resolveChartKey, resolveChartLabel } from './chart';

const config = {
  desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  chrome: { label: 'Chrome' },
  bare: {},
} satisfies ChartConfig;

describe('resolveChartKey', () => {
  test('uses a string dataKey', () => {
    expect(resolveChartKey({ dataKey: 'desktop', name: 'Other' })).toBe('desktop');
  });

  test('falls back to the name for a function dataKey', () => {
    expect(resolveChartKey({ dataKey: () => 1, name: 'desktop' })).toBe('desktop');
  });

  test('reads the nameKey field of the data row before the dataKey', () => {
    expect(resolveChartKey({ dataKey: 'visitors', payload: { browser: 'chrome' } }, 'browser')).toBe('chrome');
  });

  test('is undefined when the nameKey field is not a string', () => {
    expect(resolveChartKey({ dataKey: 'visitors', payload: { browser: 3 } }, 'browser')).toBeUndefined();
  });

  test('is undefined when nothing names the series', () => {
    expect(resolveChartKey({ dataKey: () => 1 })).toBeUndefined();
  });
});

describe('resolveChartEntry', () => {
  test('is undefined for a key the config does not have', () => {
    expect(resolveChartEntry(config, { dataKey: 'tablet' })).toBeUndefined();
  });

  test('finds the entry by nameKey', () => {
    expect(resolveChartEntry(config, { payload: { browser: 'chrome' } }, 'browser')).toBe(config.chrome);
  });
});

describe('resolveChartLabel', () => {
  test('prefers the config label', () => {
    expect(resolveChartLabel(config, { dataKey: 'desktop', name: 'desktop' })).toBe('Desktop');
  });

  test('falls back to the Recharts name when the config entry has no label', () => {
    expect(resolveChartLabel(config, { dataKey: 'bare', name: 'Bare name' })).toBe('Bare name');
  });

  test('falls back to the key when the config has no entry and there is no name', () => {
    expect(resolveChartLabel(config, { dataKey: 'tablet' })).toBe('tablet');
  });
});
